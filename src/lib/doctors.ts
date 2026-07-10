import type { Feature, Polygon } from 'geojson'
import { pointInPolygon } from './valhalla'
import { supabase } from './supabase'

export interface Doctor {
  id: string
  nom: string
  prenom: string
  specialty: string
  adresse: string
  codePostal: string
  ville: string
  lat: number
  lon: number
  telephone?: string
  secteur?: string
}

/**
 * Calcule la bounding box d'un polygone GeoJSON
 */
function getBoundingBox(polygon: Feature<Polygon>): { minLat: number; maxLat: number; minLon: number; maxLon: number } {
  const coords = polygon.geometry.coordinates[0] // Premier anneau du polygone

  let minLat = Infinity, maxLat = -Infinity
  let minLon = Infinity, maxLon = -Infinity

  for (const [lon, lat] of coords) {
    if (lat < minLat) minLat = lat
    if (lat > maxLat) maxLat = lat
    if (lon < minLon) minLon = lon
    if (lon > maxLon) maxLon = lon
  }

  return { minLat, maxLat, minLon, maxLon }
}

/**
 * Récupère les médecins dans une zone isochrone depuis Supabase
 * Utilise une bounding box pour le filtrage serveur + pointInPolygon côté client
 * Pagination automatique pour récupérer TOUS les résultats
 */
export async function fetchDoctorsInZone(
  isochrone: Feature<Polygon>,
  specialty: string
): Promise<Doctor[]> {
  // Calculer la bounding box
  const bbox = getBoundingBox(isochrone)

  // Pagination pour récupérer tous les résultats
  const PAGE_SIZE = 1000
  let allData: Array<{
    id: number
    nom: string
    prenom: string
    specialty: string
    adresse: string | null
    code_postal: string
    ville: string
    lat: number
    lon: number
    telephone: string | null
    secteur: string | null
  }> = []
  let offset = 0
  let hasMore = true

  while (hasMore) {
    let query = supabase
      .from('doctors')
      .select('id, nom, prenom, specialty, adresse, code_postal, ville, lat, lon, telephone, secteur')
      .gt('lat', bbox.minLat)
      .lt('lat', bbox.maxLat)
      .gt('lon', bbox.minLon)
      .lt('lon', bbox.maxLon)
      .gt('lat', 0) // Exclure les échecs de géocodage
      .range(offset, offset + PAGE_SIZE - 1)

    // Filtre par spécialité si spécifié
    if (specialty !== 'all') {
      query = query.eq('specialty', specialty)
    }

    const { data, error } = await query

    if (error) {
      console.error('Erreur Supabase:', error)
      break
    }

    if (!data || data.length === 0) {
      hasMore = false
    } else {
      allData = allData.concat(data)
      offset += PAGE_SIZE
      hasMore = data.length === PAGE_SIZE // Continue si page complète
    }
  }

  // Filtrage précis avec pointInPolygon
  const doctorsInZone = allData.filter(doc =>
    pointInPolygon(doc.lat, doc.lon, isochrone)
  )

  // Mapper vers l'interface Doctor
  return doctorsInZone.map(doc => ({
    id: String(doc.id),
    nom: doc.nom,
    prenom: doc.prenom,
    specialty: doc.specialty,
    adresse: doc.adresse || '',
    codePostal: doc.code_postal,
    ville: doc.ville,
    lat: doc.lat,
    lon: doc.lon,
    telephone: doc.telephone || undefined,
    secteur: doc.secteur || undefined,
  }))
}

/**
 * Récupère les spécialités disponibles depuis Supabase
 */
export async function fetchSpecialties(): Promise<string[]> {
  const { data, error } = await supabase
    .from('doctors')
    .select('specialty')
    .gt('lat', 0)
    .limit(1000)

  if (error || !data) return []

  // Extraire les spécialités uniques
  const specialties = Array.from(new Set(data.map(d => d.specialty).filter(Boolean)))
  return specialties.sort()
}

// === LEGACY: Fonctions gardées pour compatibilité (non utilisées) ===

export async function loadDoctors(): Promise<Doctor[]> {
  console.warn('loadDoctors() est déprécié, utilisez fetchDoctorsInZone()')
  return []
}

export function filterDoctorsInZone(
  doctors: Doctor[],
  isochrone: Feature<Polygon>,
  specialty: string
): Doctor[] {
  console.warn('filterDoctorsInZone() est déprécié, utilisez fetchDoctorsInZone()')
  return doctors.filter((doctor) => {
    if (specialty !== 'all' && doctor.specialty !== specialty) {
      return false
    }
    return pointInPolygon(doctor.lat, doctor.lon, isochrone)
  })
}
