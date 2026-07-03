/**
 * Script pour créer un échantillon représentatif de médecins
 * Géocode 5000 médecins répartis géographiquement
 *
 * Usage: npx tsx scripts/create-sample.ts
 */

import * as fs from 'fs'
import * as path from 'path'

const INPUT_FILE = 'data_raw/ps_annuaire.csv'
const OUTPUT_FILE = 'public/data/doctors.json'
const SPECIALTIES_FILE = 'src/data/specialties.json'
const BAN_API = 'https://api-adresse.data.gouv.fr/search'

// Spécialités médicales à inclure (codes du dataset)
const MEDICAL_SPECIALTIES: Record<string, string> = {
  '01': 'Médecin généraliste',
  '02': 'Anesthésiste-réanimateur',
  '03': 'Cardiologue',
  '04': 'Chirurgien général',
  '05': 'Dermatologue',
  '06': 'Radiologue',
  '07': 'Gynécologue-Obstétricien',
  '08': 'Gastro-entérologue',
  '09': 'Médecine interne',
  '10': 'Neurochirurgien',
  '11': 'ORL',
  '12': 'Pédiatre',
  '13': 'Pneumologue',
  '14': 'Rhumatologue',
  '15': 'Ophtalmologue',
  '16': 'Chirurgien urologue',
  '17': 'Neuropsychiatre',
  '18': 'Stomatologue',
  '22': 'Médecin généraliste',
  '31': 'Angiologue',
  '32': 'Neurologue',
  '33': 'Psychiatre',
  '34': 'Gériatre',
  '35': 'Néphrologue',
  '37': 'Anatomo-pathologiste',
  '38': 'Médecin biologiste',
  '39': 'Médecine physique',
  '40': 'Endocrinologue',
  '41': 'Chirurgien orthopédiste',
  '42': 'Chirurgien viscéral',
  '43': 'Chirurgien pédiatrique',
  '44': 'Chirurgien thoracique',
  '45': 'Chirurgien vasculaire',
  '46': 'Chirurgien plasticien',
  '47': 'Chirurgien maxillo-facial',
  '48': 'Oncologue médical',
  '49': 'Oncologue radiothérapeute',
  '51': 'Allergologue',
  '52': 'Hématologue',
  '53': 'Médecin vasculaire',
  '54': 'Médecine nucléaire',
  '56': 'Génétique médicale',
  '57': 'Médecin du sport',
  '58': 'Infectiologue',
  '59': 'Réanimateur',
  '61': 'Urgentiste',
  '62': 'Médecin légiste',
  '63': 'Santé publique',
}

// Codes postaux par région pour échantillonnage équilibré
const REGION_PREFIXES = [
  '75', '77', '78', '91', '92', '93', '94', '95', // Île-de-France
  '13', '83', '06', '84', // PACA
  '31', '33', '34', // Occitanie / Nouvelle-Aquitaine
  '69', '38', '42', // Auvergne-Rhône-Alpes
  '59', '62', // Hauts-de-France
  '44', '35', '56', // Bretagne / Pays de la Loire
  '67', '68', // Grand Est
  '14', '76', // Normandie
  '21', '25', // Bourgogne-Franche-Comté
  '63', '03', // Auvergne
]

interface RawDoctor {
  nom: string
  prenom: string
  civilite: string
  carteVitale: boolean
  specialiteCode: string
  specialiteLibelle: string
  telephone: string
  voie: string
  complement: string
  codePostal: string
  ville: string
  secteurLibelle: string
}

interface Doctor {
  id: string
  nom: string
  specialty: string
  specialtyCode: string
  adresse: string
  codePostal: string
  ville: string
  lat: number
  lon: number
  telephone?: string
  secteur?: string
  carteVitale: boolean
}

function parseCSVLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false

  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') {
      inQuotes = !inQuotes
    } else if (char === ';' && !inQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += char
    }
  }
  result.push(current.trim())
  return result
}

async function geocodeAddress(adresse: string, codePostal: string, ville: string): Promise<{ lat: number; lon: number } | null> {
  const query = `${adresse} ${codePostal} ${ville}`.trim()
  if (!query || query.length < 5) return null

  try {
    const url = `${BAN_API}?q=${encodeURIComponent(query)}&limit=1&postcode=${codePostal}`
    const response = await fetch(url)

    if (!response.ok) return null

    const data = await response.json()

    if (data.features && data.features.length > 0) {
      const [lon, lat] = data.features[0].geometry.coordinates
      const score = data.features[0].properties.score || 0
      // Filtrer les géocodages de mauvaise qualité
      if (score < 0.4) return null
      return { lat, lon }
    }

    return null
  } catch {
    return null
  }
}

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function main() {
  console.log('=== Création échantillon médecins ===\n')

  const inputPath = path.join(process.cwd(), INPUT_FILE)
  if (!fs.existsSync(inputPath)) {
    console.error(`Fichier non trouvé: ${inputPath}`)
    process.exit(1)
  }

  console.log('Lecture du CSV...')
  const csvContent = fs.readFileSync(inputPath, 'utf-8')
  const lines = csvContent.split('\n')

  console.log(`Total lignes: ${lines.length}`)

  // Parser et filtrer les médecins
  console.log('\nParsing et filtrage...')
  const rawDoctors: RawDoctor[] = []
  const specialtiesCount: Record<string, number> = {}

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue

    const values = parseCSVLine(line)
    const specialiteCode = values[6]?.replace(/"/g, '')

    // Filtrer uniquement les spécialités médicales
    if (!MEDICAL_SPECIALTIES[specialiteCode]) continue

    const codePostal = values[16]?.replace(/"/g, '') || ''

    // Compter les spécialités
    const specLabel = values[7]?.replace(/"/g, '') || MEDICAL_SPECIALTIES[specialiteCode]
    specialtiesCount[specLabel] = (specialtiesCount[specLabel] || 0) + 1

    rawDoctors.push({
      nom: values[0]?.replace(/"/g, '') || '',
      prenom: values[1]?.replace(/"/g, '') || '',
      civilite: values[2]?.replace(/"/g, '') || '',
      carteVitale: values[4]?.replace(/"/g, '') === 'true',
      specialiteCode: specialiteCode,
      specialiteLibelle: specLabel,
      telephone: values[12]?.replace(/"/g, '') || '',
      voie: values[13]?.replace(/"/g, '') || '',
      complement: values[14]?.replace(/"/g, '') || '',
      codePostal: codePostal,
      ville: values[17]?.replace(/"/g, '') || '',
      secteurLibelle: values[21]?.replace(/"/g, '') || '',
    })
  }

  console.log(`${rawDoctors.length} médecins trouvés`)

  // Sauvegarder les spécialités pour l'UI
  const specialtiesForUI = Object.entries(specialtiesCount)
    .sort((a, b) => b[1] - a[1])
    .map(([label, count]) => ({ label, count }))

  const specDir = path.join(process.cwd(), 'src/data')
  if (!fs.existsSync(specDir)) {
    fs.mkdirSync(specDir, { recursive: true })
  }
  fs.writeFileSync(
    path.join(specDir, 'specialties.json'),
    JSON.stringify(specialtiesForUI, null, 2)
  )
  console.log(`\nSpécialités sauvegardées: ${specialtiesForUI.length}`)

  // Créer un échantillon équilibré par région
  const SAMPLE_SIZE = 5000
  const sampleByRegion: Map<string, RawDoctor[]> = new Map()

  // Grouper par préfixe de code postal
  rawDoctors.forEach(doc => {
    const prefix = doc.codePostal.substring(0, 2)
    if (!sampleByRegion.has(prefix)) {
      sampleByRegion.set(prefix, [])
    }
    sampleByRegion.get(prefix)!.push(doc)
  })

  // Prendre un échantillon équilibré
  const sample: RawDoctor[] = []
  const regionsWithDocs = Array.from(sampleByRegion.entries())
    .filter(([_, docs]) => docs.length > 0)
    .sort((a, b) => b[1].length - a[1].length)

  const perRegion = Math.ceil(SAMPLE_SIZE / regionsWithDocs.length)

  regionsWithDocs.forEach(([prefix, docs]) => {
    // Mélanger et prendre un échantillon
    const shuffled = docs.sort(() => Math.random() - 0.5)
    const take = Math.min(perRegion, shuffled.length)
    sample.push(...shuffled.slice(0, take))
  })

  // Limiter au total souhaité
  const finalSample = sample.slice(0, SAMPLE_SIZE)
  console.log(`\nÉchantillon: ${finalSample.length} médecins de ${regionsWithDocs.length} départements`)

  // Géocoder l'échantillon
  console.log('\nGéocodage en cours...')
  const doctors: Doctor[] = []
  let geocoded = 0
  let failed = 0

  for (let i = 0; i < finalSample.length; i++) {
    const raw = finalSample[i]

    const coords = await geocodeAddress(raw.voie, raw.codePostal, raw.ville)

    if (coords) {
      doctors.push({
        id: `doc-${i}`,
        nom: `Dr ${raw.prenom} ${raw.nom}`.trim(),
        specialty: raw.specialiteLibelle,
        specialtyCode: raw.specialiteCode,
        adresse: [raw.voie, raw.complement].filter(Boolean).join(', '),
        codePostal: raw.codePostal,
        ville: raw.ville,
        lat: coords.lat,
        lon: coords.lon,
        telephone: raw.telephone || undefined,
        secteur: raw.secteurLibelle || undefined,
        carteVitale: raw.carteVitale,
      })
      geocoded++
    } else {
      failed++
    }

    // Progress
    if (i % 100 === 0) {
      process.stdout.write(`\r${i}/${finalSample.length} (${geocoded} OK, ${failed} échecs)`)
    }

    // Rate limiting
    if (i % 20 === 0) {
      await sleep(100)
    }
  }

  console.log(`\n\nGéocodage terminé: ${geocoded} réussis, ${failed} échecs`)

  // Sauvegarder
  const outputPath = path.join(process.cwd(), OUTPUT_FILE)
  const outputDir = path.dirname(outputPath)
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  fs.writeFileSync(outputPath, JSON.stringify(doctors, null, 2))

  console.log(`\nFichier: ${outputPath}`)
  console.log(`Total: ${doctors.length} médecins`)

  // Stats par spécialité dans l'échantillon final
  const bySpec: Record<string, number> = {}
  doctors.forEach(d => {
    bySpec[d.specialty] = (bySpec[d.specialty] || 0) + 1
  })

  console.log('\nRépartition par spécialité:')
  Object.entries(bySpec)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .forEach(([spec, count]) => {
      console.log(`  ${spec}: ${count}`)
    })
}

main().catch(console.error)
