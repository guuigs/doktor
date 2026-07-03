/**
 * Script de géocodage des médecins via l'API BAN (Base Adresse Nationale)
 * Utilise l'API gratuite et illimitée: api-adresse.data.gouv.fr
 *
 * Usage: npx tsx scripts/geocode-doctors.ts
 */

import * as fs from 'fs'
import * as path from 'path'

const INPUT_FILE = 'data_raw/ps_annuaire.csv'
const OUTPUT_FILE = 'public/data/doctors.json'
const PROGRESS_FILE = 'data_raw/geocode_progress.json'
const BAN_API = 'https://api-adresse.data.gouv.fr/search'

// Spécialités médicales à inclure (codes du dataset)
const MEDICAL_SPECIALTIES: Record<string, string> = {
  '01': 'Médecin généraliste',
  '02': 'Anesthésiste réanimateur',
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
  '30': 'Laboratoire',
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
  '43': 'Chirurgien infantile',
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
  '58': 'Maladies infectieuses',
  '59': 'Médecine intensive',
  '61': 'Médecine d\'urgence',
  '62': 'Médecine légale',
  '63': 'Santé publique',
}

interface RawDoctor {
  nom: string
  prenom: string
  civilite: string
  raisonSociale: string
  carteVitale: boolean
  specialiteCode: string
  specialiteLibelle: string
  telephone: string
  voie: string
  complement: string
  lieuDit: string
  codePostal: string
  ville: string
  secteurCode: string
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

    if (!response.ok) {
      console.error(`Geocode error: ${response.status}`)
      return null
    }

    const data = await response.json()

    if (data.features && data.features.length > 0) {
      const [lon, lat] = data.features[0].geometry.coordinates
      return { lat, lon }
    }

    return null
  } catch (error) {
    console.error(`Geocode fetch error:`, error)
    return null
  }
}

async function geocodeBatch(doctors: RawDoctor[], startIndex: number, batchSize: number = 100): Promise<Doctor[]> {
  const results: Doctor[] = []
  const endIndex = Math.min(startIndex + batchSize, doctors.length)

  for (let i = startIndex; i < endIndex; i++) {
    const raw = doctors[i]
    const coords = await geocodeAddress(raw.voie, raw.codePostal, raw.ville)

    if (coords) {
      results.push({
        id: `doc-${i}`,
        nom: `${raw.civilite === 'F' ? 'Dr ' : 'Dr '}${raw.prenom} ${raw.nom}`.trim(),
        specialty: raw.specialiteLibelle || MEDICAL_SPECIALTIES[raw.specialiteCode] || 'Non spécifié',
        specialtyCode: raw.specialiteCode,
        adresse: [raw.voie, raw.complement, raw.lieuDit].filter(Boolean).join(', '),
        codePostal: raw.codePostal,
        ville: raw.ville,
        lat: coords.lat,
        lon: coords.lon,
        telephone: raw.telephone || undefined,
        secteur: raw.secteurLibelle || undefined,
        carteVitale: raw.carteVitale,
      })
    }

    // Rate limiting - 50 req/sec max pour BAN
    if ((i - startIndex) % 10 === 0) {
      await new Promise(resolve => setTimeout(resolve, 200))
    }

    // Progress
    if ((i - startIndex) % 100 === 0) {
      process.stdout.write(`\rGéocodé: ${i - startIndex}/${endIndex - startIndex}`)
    }
  }

  console.log()
  return results
}

async function main() {
  console.log('=== Géocodage des médecins ===\n')

  const inputPath = path.join(process.cwd(), INPUT_FILE)
  if (!fs.existsSync(inputPath)) {
    console.error(`Fichier non trouvé: ${inputPath}`)
    console.log('Lancez d\'abord: npm run download-data')
    process.exit(1)
  }

  console.log('Lecture du CSV...')
  const csvContent = fs.readFileSync(inputPath, 'utf-8')
  const lines = csvContent.split('\n')
  const headers = parseCSVLine(lines[0])

  console.log(`Headers: ${headers.slice(0, 5).join(', ')}...`)
  console.log(`Total lignes: ${lines.length}`)

  // Parser les lignes
  console.log('\nParsing et filtrage des médecins...')
  const rawDoctors: RawDoctor[] = []

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue

    const values = parseCSVLine(line)
    const specialiteCode = values[6]?.replace(/"/g, '')

    // Filtrer uniquement les spécialités médicales
    if (!MEDICAL_SPECIALTIES[specialiteCode]) continue

    rawDoctors.push({
      nom: values[0]?.replace(/"/g, '') || '',
      prenom: values[1]?.replace(/"/g, '') || '',
      civilite: values[2]?.replace(/"/g, '') || '',
      raisonSociale: values[3]?.replace(/"/g, '') || '',
      carteVitale: values[4]?.replace(/"/g, '') === 'true',
      specialiteCode: specialiteCode,
      specialiteLibelle: values[7]?.replace(/"/g, '') || '',
      telephone: values[12]?.replace(/"/g, '') || '',
      voie: values[13]?.replace(/"/g, '') || '',
      complement: values[14]?.replace(/"/g, '') || '',
      lieuDit: values[15]?.replace(/"/g, '') || '',
      codePostal: values[16]?.replace(/"/g, '') || '',
      ville: values[17]?.replace(/"/g, '') || '',
      secteurCode: values[20]?.replace(/"/g, '') || '',
      secteurLibelle: values[21]?.replace(/"/g, '') || '',
    })
  }

  console.log(`${rawDoctors.length} médecins à géocoder`)

  // Charger la progression si elle existe
  const progressPath = path.join(process.cwd(), PROGRESS_FILE)
  let existingDoctors: Doctor[] = []
  let startIndex = 0

  if (fs.existsSync(progressPath)) {
    const progress = JSON.parse(fs.readFileSync(progressPath, 'utf-8'))
    existingDoctors = progress.doctors || []
    startIndex = progress.lastIndex || 0
    console.log(`Reprise depuis l'index ${startIndex} (${existingDoctors.length} déjà géocodés)`)
  }

  // Géocoder par batch
  const BATCH_SIZE = 500
  const allDoctors: Doctor[] = [...existingDoctors]

  for (let i = startIndex; i < rawDoctors.length; i += BATCH_SIZE) {
    console.log(`\nBatch ${Math.floor(i / BATCH_SIZE) + 1}/${Math.ceil((rawDoctors.length - startIndex) / BATCH_SIZE)}`)

    const batchDoctors = await geocodeBatch(rawDoctors, i, BATCH_SIZE)
    allDoctors.push(...batchDoctors)

    // Sauvegarder la progression
    fs.writeFileSync(progressPath, JSON.stringify({
      lastIndex: i + BATCH_SIZE,
      doctors: allDoctors,
    }, null, 2))

    console.log(`Total géocodés: ${allDoctors.length}`)

    // Pause entre batches
    await new Promise(resolve => setTimeout(resolve, 1000))
  }

  // Sauvegarder le fichier final
  const outputPath = path.join(process.cwd(), OUTPUT_FILE)
  const outputDir = path.dirname(outputPath)
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true })
  }

  fs.writeFileSync(outputPath, JSON.stringify(allDoctors, null, 2))

  console.log(`\n=== Terminé ===`)
  console.log(`${allDoctors.length} médecins géocodés`)
  console.log(`Fichier: ${outputPath}`)

  // Stats par spécialité
  const bySpecialty: Record<string, number> = {}
  allDoctors.forEach(d => {
    bySpecialty[d.specialty] = (bySpecialty[d.specialty] || 0) + 1
  })

  console.log('\nRépartition par spécialité:')
  Object.entries(bySpecialty)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .forEach(([spec, count]) => {
      console.log(`  ${spec}: ${count}`)
    })
}

main().catch(console.error)
