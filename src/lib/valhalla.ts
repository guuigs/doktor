import type { Feature, Polygon } from 'geojson'

// Serveur Valhalla public FOSSGIS (OpenStreetMap)
const VALHALLA_URL = 'https://valhalla1.openstreetmap.de'

interface ValhallaIsochroneRequest {
  locations: Array<{ lat: number; lon: number }>
  costing: 'auto' | 'bicycle' | 'pedestrian'
  contours: Array<{ time: number }>
  polygons: boolean
  denoise: number
  generalize: number
}

interface ValhallaIsochroneResponse {
  features: Feature<Polygon>[]
  type: 'FeatureCollection'
}

/**
 * Calcule une zone isochrone via l'API Valhalla
 * @param lat Latitude du point de départ
 * @param lon Longitude du point de départ
 * @param timeMinutes Temps de trajet en minutes
 * @param mode Mode de transport
 * @returns GeoJSON Polygon de la zone accessible
 */
export async function fetchIsochrone(
  lat: number,
  lon: number,
  timeMinutes: number,
  mode: 'auto' | 'bicycle' | 'pedestrian' = 'auto'
): Promise<Feature<Polygon>> {
  const request: ValhallaIsochroneRequest = {
    locations: [{ lat, lon }],
    costing: mode,
    contours: [{ time: timeMinutes }],
    polygons: true,
    denoise: 1,
    generalize: 50, // Simplification pour réduire le nombre de points
  }

  const response = await fetch(`${VALHALLA_URL}/isochrone?json=${encodeURIComponent(JSON.stringify(request))}`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'X-Client-Id': 'doktor-app', // Identification pour usage fair-use
    },
  })

  if (!response.ok) {
    const errorText = await response.text()
    throw new Error(`Erreur Valhalla: ${response.status} - ${errorText}`)
  }

  const data: ValhallaIsochroneResponse = await response.json()

  if (!data.features || data.features.length === 0) {
    throw new Error('Aucune zone isochrone retournée')
  }

  return data.features[0]
}

/**
 * Vérifie si un point est dans un polygone GeoJSON
 * Utilise l'algorithme ray-casting
 */
export function pointInPolygon(lat: number, lon: number, polygon: Feature<Polygon>): boolean {
  const coords = polygon.geometry.coordinates[0] // Premier anneau (extérieur)
  let inside = false

  for (let i = 0, j = coords.length - 1; i < coords.length; j = i++) {
    const xi = coords[i][0], yi = coords[i][1]
    const xj = coords[j][0], yj = coords[j][1]

    const intersect = ((yi > lat) !== (yj > lat)) &&
      (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)

    if (intersect) inside = !inside
  }

  return inside
}
