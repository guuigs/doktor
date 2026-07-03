/**
 * Calcul RAPIDE de la grille de couverture médicale
 *
 * Version optimisée: charge tous les médecins en mémoire
 * puis calcule les distances localement avec Haversine.
 *
 * Usage: npx tsx scripts/compute-coverage-fast.ts
 */

import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://civtsqwekaekxqbxwqxi.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdnRzcXdla2Fla3hxYnh3cXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5OTk3MzAsImV4cCI6MjA5ODU3NTczMH0.LkTsu9tGUor-qWvpFrbp-b-AerwbsHe3M3LM95ZfUpA'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

// France métropolitaine (bounds approximatifs)
const FRANCE_BOUNDS = {
  minLat: 41.3,  // Corse sud
  maxLat: 51.1,  // Nord
  minLon: -5.1,  // Bretagne ouest
  maxLon: 9.6    // Alsace est
}

// Résolution de la grille
const GRID_STEP_KM = 5

// Conversion km -> degrés (approximatif)
const KM_TO_DEG_LAT = 1 / 111  // 1° latitude ≈ 111 km
const KM_TO_DEG_LON = (lat: number) => 1 / (111 * Math.cos(lat * Math.PI / 180))

// Spécialités principales à calculer
const SPECIALTIES: Record<string, string> = {
  '01': 'Médecin généraliste',
  '03': 'Cardiologue',
  '05': 'Dermatologue',
  '06': 'Radiologue',
  '07': 'Gynécologue',
  '12': 'Pédiatre',
  '15': 'Ophtalmologue',
  '33': 'Psychiatre',
}

// Facteur route (distance réelle ≈ 1.4 × distance à vol d'oiseau)
const ROUTE_FACTOR = 1.4
// Vitesse moyenne en km/h
const AVG_SPEED_KMH = 50

interface Doctor {
  lat: number
  lon: number
  specialty_code: string
}

function estimateMinutes(distanceKm: number): number {
  const routeDistance = distanceKm * ROUTE_FACTOR
  return Math.round((routeDistance / AVG_SPEED_KMH) * 60 * 10) / 10
}

// Formule Haversine pour distance en km
function haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Rayon Terre en km
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

function generateGridPoints(): { lat: number; lon: number }[] {
  const points: { lat: number; lon: number }[] = []
  const latStep = GRID_STEP_KM * KM_TO_DEG_LAT

  for (let lat = FRANCE_BOUNDS.minLat; lat <= FRANCE_BOUNDS.maxLat; lat += latStep) {
    const lonStep = GRID_STEP_KM * KM_TO_DEG_LON(lat)
    for (let lon = FRANCE_BOUNDS.minLon; lon <= FRANCE_BOUNDS.maxLon; lon += lonStep) {
      points.push({
        lat: Math.round(lat * 1000) / 1000,
        lon: Math.round(lon * 1000) / 1000
      })
    }
  }

  return points
}

// Calculer distances pour un point (localement, en mémoire)
function computeDistancesForPoint(
  lat: number,
  lon: number,
  doctorsBySpecialty: Map<string, Doctor[]>
): Record<string, number> {
  const distances: Record<string, number> = {}

  for (const [specCode] of Object.entries(SPECIALTIES)) {
    const doctors = doctorsBySpecialty.get(specCode) || []

    if (doctors.length === 0) {
      distances[specCode] = 999
      continue
    }

    // Filtrer d'abord les médecins dans un rayon approximatif (optimisation)
    const nearbyDoctors = doctors.filter(doc =>
      Math.abs(doc.lat - lat) < 1 && Math.abs(doc.lon - lon) < 1.5
    )

    const searchList = nearbyDoctors.length > 0 ? nearbyDoctors : doctors

    let minDist = Infinity
    for (const doc of searchList) {
      const dist = haversineDistance(lat, lon, doc.lat, doc.lon)
      if (dist < minDist) minDist = dist
    }

    distances[specCode] = minDist < Infinity ? estimateMinutes(minDist) : 999
  }

  return distances
}

async function loadAllDoctors(): Promise<Map<string, Doctor[]>> {
  console.log('Chargement des médecins depuis Supabase...')

  const doctorsBySpecialty = new Map<string, Doctor[]>()
  const specCodes = Object.keys(SPECIALTIES)

  for (const specCode of specCodes) {
    doctorsBySpecialty.set(specCode, [])
  }

  // Charger par batches de 1000
  let offset = 0
  const batchSize = 1000
  let totalLoaded = 0

  while (true) {
    const { data, error } = await supabase
      .from('doctors')
      .select('lat, lon, specialty_code')
      .not('lat', 'is', null)
      .gt('lat', 0)
      .in('specialty_code', specCodes)
      .range(offset, offset + batchSize - 1)

    if (error) {
      console.error('Erreur chargement:', error.message)
      break
    }

    if (!data || data.length === 0) break

    for (const doc of data) {
      const list = doctorsBySpecialty.get(doc.specialty_code)
      if (list) {
        list.push({
          lat: doc.lat,
          lon: doc.lon,
          specialty_code: doc.specialty_code
        })
      }
    }

    totalLoaded += data.length
    process.stdout.write(`\rChargés: ${totalLoaded} médecins...`)

    if (data.length < batchSize) break
    offset += batchSize
  }

  console.log('\n')

  // Afficher stats
  console.log('Médecins par spécialité:')
  for (const [code, name] of Object.entries(SPECIALTIES)) {
    const count = doctorsBySpecialty.get(code)?.length || 0
    console.log(`  ${code}: ${name} = ${count}`)
  }
  console.log()

  return doctorsBySpecialty
}

async function loadExistingPoints(): Promise<Set<string>> {
  console.log('Chargement des points existants...')

  const existing = new Set<string>()
  let offset = 0
  const batchSize = 1000

  while (true) {
    const { data, error } = await supabase
      .from('coverage_grid')
      .select('lat, lon')
      .range(offset, offset + batchSize - 1)

    if (error) {
      console.error('Erreur:', error.message)
      break
    }

    if (!data || data.length === 0) break

    for (const point of data) {
      existing.add(`${point.lat},${point.lon}`)
    }

    if (data.length < batchSize) break
    offset += batchSize
  }

  console.log(`${existing.size} points déjà calculés\n`)
  return existing
}

async function main() {
  console.log('╔═══════════════════════════════════════════════════════════════╗')
  console.log('║  CALCUL GRILLE COUVERTURE MÉDICALE - VERSION RAPIDE           ║')
  console.log('║  Grille 5km sur France avec ~60k médecins                     ║')
  console.log('╚═══════════════════════════════════════════════════════════════╝\n')

  // 1. Charger tous les médecins en mémoire
  const doctorsBySpecialty = await loadAllDoctors()

  const totalDoctors = Array.from(doctorsBySpecialty.values())
    .reduce((sum, arr) => sum + arr.length, 0)

  if (totalDoctors < 1000) {
    console.log('Pas assez de médecins géocodés. Attendre le géocodage.')
    return
  }

  // 2. Charger les points déjà calculés
  const existingPoints = await loadExistingPoints()

  // 3. Générer les points de grille
  console.log('Génération de la grille...')
  const allPoints = generateGridPoints()
  console.log(`${allPoints.length} points total sur la France\n`)

  // Filtrer les points déjà calculés
  const points = allPoints.filter(p => !existingPoints.has(`${p.lat},${p.lon}`))
  console.log(`${points.length} points restants à calculer\n`)

  if (points.length === 0) {
    console.log('Tous les points sont déjà calculés!')
    return
  }

  // 4. Calculer et insérer par batches
  const startTime = Date.now()
  let processed = 0
  const insertBatchSize = 100

  console.log('Début du calcul...\n')

  for (let i = 0; i < points.length; i += insertBatchSize) {
    const batch = points.slice(i, i + insertBatchSize)
    const records: { lat: number; lon: number; distances: Record<string, number> }[] = []

    for (const point of batch) {
      const distances = computeDistancesForPoint(
        point.lat,
        point.lon,
        doctorsBySpecialty
      )
      records.push({
        lat: point.lat,
        lon: point.lon,
        distances
      })
      processed++
    }

    // Insérer le batch
    const { error } = await supabase
      .from('coverage_grid')
      .insert(records)

    if (error) {
      console.error('\nErreur insertion:', error.message)
      // Continuer malgré l'erreur
    }

    // Afficher progression
    const elapsed = (Date.now() - startTime) / 1000
    const rate = processed / elapsed
    const remaining = points.length - processed
    const eta = remaining / rate / 60

    process.stdout.write(
      `\r[${new Date().toLocaleTimeString()}] ` +
      `Calculés: ${processed}/${points.length} (${Math.round(processed/points.length*100)}%) | ` +
      `${rate.toFixed(1)}/sec | ETA: ${eta.toFixed(1)} min   `
    )
  }

  const totalTime = (Date.now() - startTime) / 1000 / 60

  console.log('\n\n════════════════════════════════════════')
  console.log('CALCUL TERMINÉ!')
  console.log(`Points calculés: ${processed}`)
  console.log(`Temps total: ${totalTime.toFixed(1)} minutes`)
  console.log('════════════════════════════════════════')
}

main().catch(console.error)
