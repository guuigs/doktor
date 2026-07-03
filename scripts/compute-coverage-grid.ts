/**
 * Calcul de la grille de couverture médicale
 *
 * Génère une grille de points (5km) couvrant la France
 * et calcule pour chaque point la distance au médecin le plus proche
 * par spécialité.
 *
 * Usage: npx tsx scripts/compute-coverage-grid.ts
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
const SPECIALTIES = [
  '01', // Médecin généraliste
  '03', // Cardiologue
  '05', // Dermatologue
  '07', // Gynécologue
  '12', // Pédiatre
  '15', // Ophtalmologue
  '33', // Psychiatre
  '06', // Radiologue
]

// Facteur route (distance réelle ≈ 1.4 × distance à vol d'oiseau)
const ROUTE_FACTOR = 1.4
// Vitesse moyenne en km/h
const AVG_SPEED_KMH = 50

function estimateMinutes(distanceKm: number): number {
  const routeDistance = distanceKm * ROUTE_FACTOR
  return Math.round((routeDistance / AVG_SPEED_KMH) * 60 * 10) / 10
}

async function generateGridPoints(): Promise<{ lat: number; lon: number }[]> {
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

async function computeDistancesForPoint(
  lat: number,
  lon: number
): Promise<Record<string, number>> {
  const distances: Record<string, number> = {}

  // Requête SQL pour trouver le médecin le plus proche par spécialité
  // Utilise ST_DistanceSphere pour avoir la distance en mètres
  const { data, error } = await supabase.rpc('get_nearest_doctors_distance', {
    p_lat: lat,
    p_lon: lon,
    p_specialties: SPECIALTIES
  })

  if (error) {
    // Fallback: requête directe par spécialité
    for (const spec of SPECIALTIES) {
      const { data: nearest } = await supabase
        .from('doctors')
        .select('lat, lon')
        .eq('specialty_code', spec)
        .not('lat', 'is', null)
        .gt('lat', 0)
        .order('lat')  // Approximation grossière
        .limit(100)

      if (nearest && nearest.length > 0) {
        // Calculer distance min manuellement
        let minDist = Infinity
        for (const doc of nearest) {
          const dist = haversineDistance(lat, lon, doc.lat, doc.lon)
          if (dist < minDist) minDist = dist
        }
        if (minDist < Infinity) {
          distances[spec] = estimateMinutes(minDist)
        }
      }
    }
  } else if (data) {
    for (const row of data) {
      distances[row.specialty_code] = estimateMinutes(row.distance_km)
    }
  }

  return distances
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

async function computeDistancesSQL(lat: number, lon: number): Promise<Record<string, number>> {
  // Utiliser la fonction PostGIS optimisée
  const { data, error } = await supabase.rpc('compute_coverage_point', {
    p_lat: lat,
    p_lon: lon
  })

  if (!error && data) {
    return data as Record<string, number>
  }

  // Fallback: calcul manuel avec Haversine
  const distances: Record<string, number> = {}

  for (const spec of SPECIALTIES) {
    // Récupérer les médecins de cette spécialité dans un rayon approximatif
    const { data: doctors } = await supabase
      .from('doctors')
      .select('lat, lon')
      .eq('specialty_code', spec)
      .not('lat', 'is', null)
      .gt('lat', 0)
      .gte('lat', lat - 1)  // Environ 111km
      .lte('lat', lat + 1)
      .gte('lon', lon - 1.5)
      .lte('lon', lon + 1.5)

    if (doctors && doctors.length > 0) {
      let minDist = Infinity
      for (const doc of doctors) {
        const dist = haversineDistance(lat, lon, doc.lat, doc.lon)
        if (dist < minDist) minDist = dist
      }
      distances[spec] = estimateMinutes(minDist)
    } else {
      // Chercher plus loin
      const { data: farDoctors } = await supabase
        .from('doctors')
        .select('lat, lon')
        .eq('specialty_code', spec)
        .not('lat', 'is', null)
        .gt('lat', 0)
        .limit(500)

      if (farDoctors && farDoctors.length > 0) {
        let minDist = Infinity
        for (const doc of farDoctors) {
          const dist = haversineDistance(lat, lon, doc.lat, doc.lon)
          if (dist < minDist) minDist = dist
        }
        distances[spec] = estimateMinutes(minDist)
      } else {
        distances[spec] = 999
      }
    }
  }

  return distances
}

async function main() {
  console.log('╔═══════════════════════════════════════════════╗')
  console.log('║  CALCUL GRILLE COUVERTURE MÉDICALE (5km)      ║')
  console.log('╚═══════════════════════════════════════════════╝\n')

  // Vérifier combien de médecins sont géocodés
  const { count } = await supabase
    .from('doctors')
    .select('*', { count: 'exact', head: true })
    .not('lat', 'is', null)
    .gt('lat', 0)

  console.log(`Médecins géocodés disponibles: ${count}\n`)

  if (!count || count < 1000) {
    console.log('Pas assez de médecins géocodés. Attendre le géocodage.')
    return
  }

  // Générer les points de grille
  console.log('Génération de la grille...')
  const points = await generateGridPoints()
  console.log(`${points.length} points à calculer\n`)

  // Vérifier si des points existent déjà
  const { count: existingCount } = await supabase
    .from('coverage_grid')
    .select('*', { count: 'exact', head: true })

  if (existingCount && existingCount > 0) {
    console.log(`${existingCount} points déjà calculés. Reprise...\n`)
  }

  const startTime = Date.now()
  let processed = 0
  let skipped = 0
  const batchSize = 50

  for (let i = 0; i < points.length; i += batchSize) {
    const batch = points.slice(i, i + batchSize)
    const records: any[] = []

    for (const point of batch) {
      // Vérifier si ce point existe déjà
      const { data: existing } = await supabase
        .from('coverage_grid')
        .select('id')
        .eq('lat', point.lat)
        .eq('lon', point.lon)
        .limit(1)

      if (existing && existing.length > 0) {
        skipped++
        continue
      }

      // Calculer les distances
      const distances = await computeDistancesSQL(point.lat, point.lon)

      records.push({
        lat: point.lat,
        lon: point.lon,
        distances
      })

      processed++
    }

    // Insérer le batch
    if (records.length > 0) {
      const { error } = await supabase
        .from('coverage_grid')
        .insert(records)

      if (error) {
        console.error('Erreur insertion:', error.message)
      }
    }

    // Afficher progression
    const elapsed = (Date.now() - startTime) / 1000
    const rate = processed / elapsed
    const remaining = points.length - i - batch.length
    const eta = remaining / rate / 60

    process.stdout.write(
      `\r[${new Date().toLocaleTimeString()}] ` +
      `Traités: ${processed} | Skippés: ${skipped} | ` +
      `${rate.toFixed(1)}/sec | ETA: ${eta.toFixed(0)} min   `
    )
  }

  console.log('\n\nCalcul terminé!')
  console.log(`Points calculés: ${processed}`)
  console.log(`Points skippés: ${skipped}`)
}

main().catch(console.error)
