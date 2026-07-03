/**
 * Script d'import et géocodage massif des médecins vers Supabase
 *
 * - Lit le CSV source (185k médecins)
 * - Insère dans Supabase par batch
 * - Géocode progressivement via API BAN
 * - Peut être interrompu et repris (sauvegarde progression)
 *
 * Usage: npx tsx scripts/import-to-supabase.ts
 */

import * as fs from 'fs'
import * as path from 'path'
import { createClient } from '@supabase/supabase-js'

// Configuration Supabase
const SUPABASE_URL = 'https://civtsqwekaekxqbxwqxi.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdnRzcXdla2Fla3hxYnh3cXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5OTk3MzAsImV4cCI6MjA5ODU3NTczMH0.LkTsu9tGUor-qWvpFrbp-b-AerwbsHe3M3LM95ZfUpA'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// Fichiers
const INPUT_FILE = 'data_raw/ps_annuaire.csv'
const PROGRESS_FILE = 'data_raw/import_progress.json'
const BAN_API = 'https://api-adresse.data.gouv.fr/search'

// Configuration
const BATCH_SIZE = 500 // Médecins par batch d'insertion
const GEOCODE_BATCH = 50 // Géocodages avant pause
const GEOCODE_DELAY = 100 // ms entre chaque géocodage
const SAVE_INTERVAL = 1000 // Sauvegarder progression tous les X géocodages

// Spécialités médicales à inclure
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

interface Progress {
  phase: 'import' | 'geocode'
  importedCount: number
  geocodedCount: number
  lastGeocodedId: number
  startedAt: string
  updatedAt: string
  errors: number
}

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

function loadProgress(): Progress | null {
  const progressPath = path.join(process.cwd(), PROGRESS_FILE)
  if (fs.existsSync(progressPath)) {
    return JSON.parse(fs.readFileSync(progressPath, 'utf-8'))
  }
  return null
}

function saveProgress(progress: Progress): void {
  progress.updatedAt = new Date().toISOString()
  const progressPath = path.join(process.cwd(), PROGRESS_FILE)
  fs.writeFileSync(progressPath, JSON.stringify(progress, null, 2))
}

async function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

async function geocodeAddress(adresse: string, codePostal: string, ville: string): Promise<{ lat: number; lon: number; score: number } | null> {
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
      if (score < 0.4) return null
      return { lat, lon, score }
    }

    return null
  } catch {
    return null
  }
}

async function importPhase(progress: Progress): Promise<void> {
  console.log('\n=== PHASE 1: Import des médecins ===\n')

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
  console.log('Parsing et filtrage des médecins...')
  const doctors: RawDoctor[] = []

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim()
    if (!line) continue

    const values = parseCSVLine(line)
    const specialiteCode = values[6]?.replace(/"/g, '')

    if (!MEDICAL_SPECIALTIES[specialiteCode]) continue

    const codePostal = values[16]?.replace(/"/g, '') || ''
    const specLabel = values[7]?.replace(/"/g, '') || MEDICAL_SPECIALTIES[specialiteCode]

    doctors.push({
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

  console.log(`${doctors.length} médecins à importer\n`)

  // Import par batch
  let imported = 0
  const totalBatches = Math.ceil(doctors.length / BATCH_SIZE)

  for (let batch = 0; batch < totalBatches; batch++) {
    const start = batch * BATCH_SIZE
    const end = Math.min(start + BATCH_SIZE, doctors.length)
    const batchDoctors = doctors.slice(start, end)

    const records = batchDoctors.map(doc => ({
      nom: doc.nom,
      prenom: doc.prenom,
      civilite: doc.civilite,
      specialty: doc.specialiteLibelle,
      specialty_code: doc.specialiteCode,
      adresse: doc.voie,
      complement_adresse: doc.complement || null,
      code_postal: doc.codePostal,
      ville: doc.ville,
      telephone: doc.telephone || null,
      secteur: doc.secteurLibelle || null,
      carte_vitale: doc.carteVitale,
    }))

    const { error } = await supabase.from('doctors').insert(records)

    if (error) {
      console.error(`Erreur batch ${batch + 1}:`, error.message)
      progress.errors++
    } else {
      imported += batchDoctors.length
    }

    process.stdout.write(`\rBatch ${batch + 1}/${totalBatches} - ${imported} médecins importés`)

    // Sauvegarder progression
    if (batch % 10 === 0) {
      progress.importedCount = imported
      saveProgress(progress)
    }
  }

  console.log(`\n\nImport terminé: ${imported} médecins`)
  progress.importedCount = imported
  progress.phase = 'geocode'
  saveProgress(progress)
}

async function geocodePhase(progress: Progress): Promise<void> {
  console.log('\n=== PHASE 2: Géocodage des adresses ===\n')

  let geocoded = progress.geocodedCount
  let errors = progress.errors
  let lastId = progress.lastGeocodedId

  // Boucle de géocodage
  while (true) {
    // Récupérer un batch de médecins non géocodés
    const { data: doctors, error } = await supabase
      .from('doctors')
      .select('id, adresse, code_postal, ville')
      .is('lat', null)
      .gt('id', lastId)
      .order('id')
      .limit(GEOCODE_BATCH)

    if (error) {
      console.error('Erreur lecture:', error.message)
      await sleep(5000)
      continue
    }

    if (!doctors || doctors.length === 0) {
      console.log('\nTous les médecins ont été géocodés!')
      break
    }

    for (const doc of doctors) {
      const coords = await geocodeAddress(doc.adresse || '', doc.code_postal, doc.ville)

      if (coords) {
        const { error: updateError } = await supabase
          .from('doctors')
          .update({
            lat: coords.lat,
            lon: coords.lon,
            geocode_score: coords.score,
            geocoded_at: new Date().toISOString(),
          })
          .eq('id', doc.id)

        if (updateError) {
          errors++
        } else {
          geocoded++
        }
      } else {
        // Marquer comme non géocodable (lat = 0)
        await supabase
          .from('doctors')
          .update({ lat: 0, lon: 0, geocoded_at: new Date().toISOString() })
          .eq('id', doc.id)
        errors++
      }

      lastId = doc.id
      await sleep(GEOCODE_DELAY)
    }

    // Afficher progression
    process.stdout.write(`\rGéocodés: ${geocoded} | Échecs: ${errors} | Dernier ID: ${lastId}`)

    // Sauvegarder progression
    if (geocoded % SAVE_INTERVAL < GEOCODE_BATCH) {
      progress.geocodedCount = geocoded
      progress.lastGeocodedId = lastId
      progress.errors = errors
      saveProgress(progress)
    }
  }

  console.log(`\n\nGéocodage terminé!`)
  console.log(`  - Réussis: ${geocoded}`)
  console.log(`  - Échecs: ${errors}`)

  progress.geocodedCount = geocoded
  progress.errors = errors
  saveProgress(progress)
}

async function main() {
  console.log('╔══════════════════════════════════════════╗')
  console.log('║  IMPORT & GÉOCODAGE MÉDECINS → SUPABASE  ║')
  console.log('╚══════════════════════════════════════════╝')
  console.log(`\nDébut: ${new Date().toLocaleString()}`)

  // Charger ou créer progression
  let progress = loadProgress()

  if (progress) {
    console.log(`\nReprise depuis la progression sauvegardée:`)
    console.log(`  - Phase: ${progress.phase}`)
    console.log(`  - Importés: ${progress.importedCount}`)
    console.log(`  - Géocodés: ${progress.geocodedCount}`)
    console.log(`  - Dernier ID: ${progress.lastGeocodedId}`)
  } else {
    progress = {
      phase: 'import',
      importedCount: 0,
      geocodedCount: 0,
      lastGeocodedId: 0,
      startedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      errors: 0,
    }
    saveProgress(progress)
  }

  // Exécuter les phases
  if (progress.phase === 'import') {
    await importPhase(progress)
  }

  if (progress.phase === 'geocode') {
    await geocodePhase(progress)
  }

  console.log(`\nFin: ${new Date().toLocaleString()}`)
  console.log('Script terminé avec succès!')
}

// Gestion interruption (Ctrl+C)
process.on('SIGINT', () => {
  console.log('\n\nInterruption détectée. Progression sauvegardée.')
  console.log('Relancez le script pour reprendre.')
  process.exit(0)
})

main().catch(err => {
  console.error('\nErreur fatale:', err)
  process.exit(1)
})
