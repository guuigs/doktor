'use client'

import { useEffect, useState, useRef } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import { createClient } from '@supabase/supabase-js'
import 'leaflet/dist/leaflet.css'

const SUPABASE_URL = 'https://civtsqwekaekxqbxwqxi.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNpdnRzcXdla2Fla3hxYnh3cXhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODI5OTk3MzAsImV4cCI6MjA5ODU3NTczMH0.LkTsu9tGUor-qWvpFrbp-b-AerwbsHe3M3LM95ZfUpA'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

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

// Polygone précis de la France métropolitaine
const FRANCE_POLYGON: [number, number][] = [
  // NORD - Dunkerque à frontière belge (PAS au-dessus de Lille dans la mer!)
  [51.09, 2.15],  // Bray-Dunes (point le plus au nord)
  [51.05, 2.55],  // Frontière belge côte
  [50.95, 2.9],   // Vers Mouscron
  [50.8, 3.15],   // Tournai
  [50.5, 3.7],    // Frontière belge
  [50.2, 4.2], [50.0, 4.5], [49.8, 4.9], [49.6, 5.4],
  // Nord-Est - Ardennes - Lorraine - Luxembourg
  [49.55, 5.85], [49.5, 6.35], [49.45, 6.55], [49.25, 6.75],
  [49.15, 7.4], [49.05, 8.2],
  // Alsace - frontière allemande
  [48.95, 8.25], [48.55, 7.85], [48.05, 7.65], [47.6, 7.62],
  // Jura - Suisse
  [47.5, 7.15], [47.35, 6.95], [47.1, 6.7], [46.85, 6.45], [46.5, 6.25],
  // Alpes - Suisse - Italie
  [46.35, 6.85], [46.15, 7.05], [45.95, 7.15], [45.75, 7.05],
  [45.45, 6.85], [45.15, 6.95], [44.85, 7.15], [44.45, 7.35], [44.15, 7.65],
  // Côte d'Azur - Monaco - Menton
  [43.85, 7.65], [43.75, 7.5], [43.65, 7.35], [43.5, 7.05], [43.35, 6.8],
  // Provence - Méditerranée
  [43.25, 6.6], [43.15, 6.35], [43.1, 5.85], [43.2, 5.35], [43.3, 4.95],
  [43.35, 4.55], [43.4, 4.15], [43.25, 3.85], [43.1, 3.45], [42.95, 3.1],
  // PYRENEES - frontière espagnole précise (reste côté français!)
  [42.65, 3.05],  // Cap Béar
  [42.45, 2.9],   // Cerbère - frontière
  [42.42, 2.5],   // Pyrénées-Orientales
  [42.42, 2.0],   // Andorre approche
  [42.5, 1.75],   // Sud Andorre
  [42.55, 1.45],  // Ariège
  [42.7, 1.0],    // Haute montagne
  [42.8, 0.5],    // Col du Somport
  [42.85, 0.0],   // Pyrénées centrales
  [42.95, -0.5],  // Pyrénées-Atlantiques
  [43.1, -1.0],   // Approche côte
  [43.25, -1.35], // Vers Hendaye
  [43.35, -1.78], // Hendaye - frontière espagnole exacte
  // Côte Atlantique - Pays Basque - Landes
  [43.45, -1.6], [43.7, -1.5], [44.15, -1.2], [44.55, -1.2],
  [44.95, -1.2], [45.35, -1.2], [45.65, -1.2],
  // Vendée - Loire-Atlantique
  [46.05, -1.3], [46.3, -1.55], [46.5, -1.85], [46.7, -2.15],
  [46.95, -2.3], [47.15, -2.5],
  // Bretagne sud
  [47.3, -2.8], [47.45, -3.1], [47.6, -3.5], [47.7, -3.95],
  [47.8, -4.45], [47.95, -4.7],
  // Bretagne ouest - Finistère
  [48.3, -4.8], [48.5, -4.75], [48.6, -4.5], [48.65, -4.15],
  [48.6, -3.75], [48.7, -3.5], [48.75, -3.15], [48.65, -2.8],
  // Bretagne nord - LANNION inclus
  [48.6, -2.45], [48.65, -2.05],
  [48.73, -1.8],  // Paimpol
  [48.85, -1.55], // Au-dessus de Lannion / Côte de Granit Rose
  [48.7, -1.4],   // Vers Saint-Malo
  // MONT SAINT-MICHEL - baie précise
  [48.68, -1.35], // Cancale
  [48.65, -1.25], // Pointe du Grouin
  // AVRANCHES à COUTANCES - côte ouest Cotentin sud
  [48.72, -1.2],  // Baie MSM côté est
  [48.78, -1.35], // Avranches
  [48.9, -1.5],   // Granville
  [49.0, -1.55],  // Coutances côte
  [49.3, -1.65],  // Barneville-Carteret
  [49.55, -1.85], // Cap de la Hague
  [49.72, -1.95], // Pointe nord-ouest (Goury)
  [49.7, -1.6],   // Cherbourg
  [49.68, -1.25], // Barfleur
  [49.5, -1.1],   // Utah Beach
  [49.4, -0.9],   // Côte est Cotentin
  [49.35, -0.55], // Baie des Veys
  // LE HAVRE à DIEPPE - Côte d'Albâtre précise
  [49.3, -0.2],   // Trouville
  [49.44, 0.0],   // Honfleur
  [49.52, 0.1],   // Le Havre
  [49.55, 0.25],  // Cap de la Hève
  [49.72, 0.35],  // Fécamp
  [49.78, 0.55],  // Saint-Valery-en-Caux
  [49.88, 0.85],  // Veules-les-Roses
  [49.95, 1.1],   // Dieppe
  [50.05, 1.38],  // Ault / Mers-les-Bains
  [50.1, 1.55],   // Baie de Somme
  // HAUT DE FRANCE - côte précise (pas dans la mer au nord!)
  [50.35, 1.58],  // Berck
  [50.55, 1.6],   // Le Touquet
  [50.75, 1.6],   // Boulogne
  [50.95, 1.85],  // Calais
  [51.03, 2.1],   // Dunkerque
  [51.09, 2.15],  // Retour au point de départ
]

// CORSE - contours précis (côte EST élargie)
const CORSE_POLYGON: [number, number][] = [
  // Cap Corse (nord)
  [43.02, 9.38],  // Macinaggio
  [42.98, 9.55],  // Pointe est Cap Corse (élargi)
  [42.85, 9.58],  // Bastia approche (élargi)
  [42.7, 9.55],   // Bastia sud (élargi)
  // Côte est (élargie +0.05°)
  [42.45, 9.6],   // Plaine orientale
  [42.15, 9.55],  // Ghisonaccia
  [41.85, 9.52],  // Porto-Vecchio nord
  [41.6, 9.45],   // Porto-Vecchio
  [41.4, 9.35],   // Bonifacio est
  // Pointe sud
  [41.35, 9.2],   // Capo Pertusato
  [41.36, 9.0],   // Bonifacio ouest
  // Côte ouest
  [41.42, 8.78],  // Sartène sud
  [41.58, 8.7],   // Propriano
  [41.83, 8.65],  // Ajaccio sud
  [41.92, 8.6],   // Ajaccio
  [42.05, 8.58],  // Ajaccio nord
  [42.25, 8.52],  // Sagone
  [42.4, 8.48],   // Porto
  [42.55, 8.52],  // Calvi sud
  [42.58, 8.7],   // Calvi
  [42.72, 8.8],   // Ile-Rousse
  [42.85, 8.98],  // Saint-Florent
  [42.96, 9.18],  // Cap Corse ouest
  [43.02, 9.38],  // Retour
]

function isPointInPolygon(lat: number, lon: number, polygon: [number, number][]): boolean {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [yi, xi] = polygon[i]
    const [yj, xj] = polygon[j]
    if (((yi > lat) !== (yj > lat)) && (lon < (xj - xi) * (lat - yi) / (yj - yi) + xi)) {
      inside = !inside
    }
  }
  return inside
}

function isInFrance(lat: number, lon: number): boolean {
  return isPointInPolygon(lat, lon, FRANCE_POLYGON) || isPointInPolygon(lat, lon, CORSE_POLYGON)
}

// Couleur selon le temps (gradient fluide)
function getColor(minutes: number): string {
  if (minutes <= 5) return '#22c55e'   // vert
  if (minutes <= 10) return '#84cc16'  // vert-jaune
  if (minutes <= 15) return '#eab308'  // jaune
  if (minutes <= 20) return '#f97316'  // orange
  if (minutes <= 30) return '#ef4444'  // rouge
  if (minutes <= 45) return '#dc2626'  // rouge foncé
  if (minutes <= 60) return '#991b1b'  // rouge très foncé
  return '#450a0a'                      // bordeaux
}

interface GridPoint {
  lat: number
  lon: number
  distances: Record<string, number>
}

// Cache des couleurs pré-calculées pour chaque valeur de minutes (0-120)
const COLOR_CACHE: string[] = []
for (let i = 0; i <= 120; i++) {
  COLOR_CACHE[i] = getColor(i)
}

// Composant Canvas optimisé
function CanvasGridLayer({
  points,
  specialty,
  opacity
}: {
  points: GridPoint[]
  specialty: string
  opacity: number
}) {
  const map = useMap()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const frameRef = useRef<number>(0)
  const isMovingRef = useRef(false)
  const lastDrawRef = useRef(0)

  useEffect(() => {
    if (points.length === 0) return

    // Créer le canvas
    const canvas = document.createElement('canvas')
    canvas.style.position = 'absolute'
    canvas.style.pointerEvents = 'none'
    canvas.style.zIndex = '400'
    canvasRef.current = canvas

    const pane = map.getPanes().overlayPane
    if (pane) pane.appendChild(canvas)

    // Pas de la grille: 5km en degrés
    const STEP_LAT = 5 / 111

    function draw(skipEvery = 1) {
      if (!canvasRef.current) return
      const ctx = canvasRef.current.getContext('2d')
      if (!ctx) return

      const size = map.getSize()
      canvasRef.current.width = size.x
      canvasRef.current.height = size.y

      const topLeft = map.containerPointToLayerPoint([0, 0])
      L.DomUtil.setPosition(canvasRef.current, topLeft)

      const bounds = map.getBounds()
      const margin = 0.05

      ctx.globalAlpha = opacity

      let drawn = 0
      let idx = 0

      for (const point of points) {
        idx++
        // Skip des points pendant le mouvement pour fluidité
        if (skipEvery > 1 && idx % skipEvery !== 0) continue

        // Culling rapide
        if (point.lat < bounds.getSouth() - margin ||
            point.lat > bounds.getNorth() + margin ||
            point.lon < bounds.getWest() - margin ||
            point.lon > bounds.getEast() + margin) {
          continue
        }

        const minutes = point.distances[specialty]
        if (minutes === undefined || minutes >= 500) continue

        // Pas en longitude
        const cosLat = Math.cos(point.lat * 0.01745329252) // PI/180 pré-calculé
        const STEP_LON = 5 / (111 * cosLat)

        // Coordonnées pixels
        const nwPx = map.latLngToContainerPoint([point.lat + STEP_LAT * 0.5, point.lon - STEP_LON * 0.5])
        const sePx = map.latLngToContainerPoint([point.lat - STEP_LAT * 0.5, point.lon + STEP_LON * 0.5])

        // Rectangle avec léger overlap
        const x = nwPx.x - 0.5
        const y = nwPx.y - 0.5
        const w = sePx.x - nwPx.x + 1
        const h = sePx.y - nwPx.y + 1

        // Couleur depuis le cache
        const minIdx = Math.min(Math.round(minutes), 120)
        ctx.fillStyle = COLOR_CACHE[minIdx]
        ctx.fillRect(x, y, w, h)

        drawn++
      }
    }

    function drawFull() {
      draw(1)
      lastDrawRef.current = Date.now()
    }

    function drawFast() {
      // Pendant le mouvement, dessiner 1 point sur 2 pour fluidité
      const now = Date.now()
      if (now - lastDrawRef.current < 16) return // Max 60fps
      draw(2)
      lastDrawRef.current = now
    }

    function onMoveStart() {
      isMovingRef.current = true
    }

    function onMove() {
      cancelAnimationFrame(frameRef.current)
      frameRef.current = requestAnimationFrame(drawFast)
    }

    function onMoveEnd() {
      isMovingRef.current = false
      cancelAnimationFrame(frameRef.current)
      frameRef.current = requestAnimationFrame(drawFull)
    }

    map.on('movestart', onMoveStart)
    map.on('move', onMove)
    map.on('moveend', onMoveEnd)
    map.on('zoomend', drawFull)
    map.on('resize', drawFull)

    drawFull()

    return () => {
      cancelAnimationFrame(frameRef.current)
      map.off('movestart', onMoveStart)
      map.off('move', onMove)
      map.off('moveend', onMoveEnd)
      map.off('zoomend', drawFull)
      map.off('resize', drawFull)
      if (canvasRef.current?.parentNode) {
        canvasRef.current.parentNode.removeChild(canvasRef.current)
      }
    }
  }, [map, points, specialty, opacity])

  return null
}

// Info au survol
function HoverInfo({ points, specialty }: { points: GridPoint[]; specialty: string }) {
  const map = useMap()
  const [info, setInfo] = useState<{ minutes: number } | null>(null)

  useEffect(() => {
    const cellSize = 5 / 111

    const onMouseMove = (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng
      let found: GridPoint | null = null
      let minDist = cellSize

      for (const point of points) {
        const dist = Math.max(Math.abs(point.lat - lat), Math.abs(point.lon - lng))
        if (dist < minDist) {
          minDist = dist
          found = point
        }
      }

      if (found && found.distances[specialty] < 500) {
        setInfo({ minutes: found.distances[specialty] })
      } else {
        setInfo(null)
      }
    }

    map.on('mousemove', onMouseMove)
    return () => { map.off('mousemove', onMouseMove) }
  }, [map, points, specialty])

  if (!info) return null

  return (
    <div className="absolute top-24 right-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg px-4 py-2 z-[1000]">
      <div className="flex items-center gap-2">
        <div
          className="w-4 h-4 rounded"
          style={{ backgroundColor: getColor(info.minutes) }}
        />
        <span className="font-semibold text-gray-800">
          {info.minutes} min
        </span>
      </div>
    </div>
  )
}

export default function CoverageMap() {
  const [points, setPoints] = useState<GridPoint[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingStatus, setLoadingStatus] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('01')
  const [opacity, setOpacity] = useState(0.6)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function loadGrid() {
      setLoading(true)
      setError(null)

      try {
        setLoadingStatus('Comptage des points...')
        const { count } = await supabase
          .from('coverage_grid')
          .select('*', { count: 'exact', head: true })

        if (!count || count === 0) {
          setError('Aucune donnée de couverture.')
          setLoading(false)
          return
        }

        setLoadingStatus(`Chargement de ${count.toLocaleString()} points...`)

        // Charger TOUS les points avec batches plus petits pour éviter les limites Supabase
        const allPoints: GridPoint[] = []
        const batchSize = 1000  // Réduit pour éviter les limites
        let offset = 0
        let consecutiveEmpty = 0

        while (offset < count + batchSize) {
          const { data, error: fetchError } = await supabase
            .from('coverage_grid')
            .select('lat, lon, distances')
            .range(offset, offset + batchSize - 1)

          if (fetchError) {
            console.error('Fetch error at offset', offset, fetchError)
            break
          }

          if (!data || data.length === 0) {
            consecutiveEmpty++
            if (consecutiveEmpty > 2) break  // Arrêter après 2 batches vides consécutifs
            offset += batchSize
            continue
          }

          consecutiveEmpty = 0
          allPoints.push(...data)
          offset += batchSize
          setLoadingStatus(`${allPoints.length.toLocaleString()} / ${count.toLocaleString()} points...`)
        }

        console.log(`Loaded ${allPoints.length} points from database (expected ${count})`)

        // Filtrer les points en France (terre ferme uniquement)
        const francePoints = allPoints.filter(p => isInFrance(p.lat, p.lon))
        console.log(`After France filter: ${francePoints.length} points`)

        setPoints(francePoints)

      } catch (err) {
        console.error('Erreur:', err)
        setError('Erreur de chargement des données')
      }

      setLoading(false)
    }

    loadGrid()
  }, [])

  return (
    <div className="h-screen w-full flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-md p-4 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-xl font-bold text-gray-800">
              Couverture médicale en France
            </h1>
            <p className="text-sm text-gray-500">
              Temps d'accès au médecin le plus proche
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Spécialité:</label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="border-2 border-blue-200 rounded-lg px-3 py-1.5 text-sm bg-white font-medium focus:border-blue-500 outline-none"
              >
                {Object.entries(SPECIALTIES).map(([code, name]) => (
                  <option key={code} value={code}>{name}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">Opacité:</label>
              <input
                type="range"
                min="0.2"
                max="0.9"
                step="0.05"
                value={opacity}
                onChange={(e) => setOpacity(parseFloat(e.target.value))}
                className="w-24"
              />
              <span className="text-xs text-gray-500 w-8">{Math.round(opacity * 100)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Légende */}
      <div className="absolute bottom-8 left-4 bg-white/95 backdrop-blur-sm rounded-xl shadow-xl p-4 z-[1000]">
        <div className="text-sm font-bold mb-3 text-gray-800">Temps de trajet</div>
        <div className="space-y-1">
          {[
            { min: 5, label: '< 5 min' },
            { min: 10, label: '5-10 min' },
            { min: 15, label: '10-15 min' },
            { min: 25, label: '15-25 min' },
            { min: 40, label: '25-40 min' },
            { min: 60, label: '40-60 min' },
            { min: 90, label: '> 1h' },
          ].map(({ min, label }) => (
            <div key={min} className="flex items-center gap-2 text-sm">
              <div className="w-6 h-3.5 rounded-sm" style={{ backgroundColor: getColor(min) }} />
              <span className="text-gray-600">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Retour */}
      <a
        href="/"
        className="absolute top-24 left-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg px-4 py-2 z-[1000] text-sm font-medium text-blue-600 hover:bg-blue-50"
      >
        ← Recherche
      </a>

      {/* Stats */}
      {!loading && points.length > 0 && (
        <div className="absolute bottom-8 right-4 bg-white/95 backdrop-blur-sm rounded-lg shadow-lg px-4 py-2 z-[1000] text-sm text-gray-600">
          {points.length.toLocaleString()} zones affichées
        </div>
      )}

      {/* Carte */}
      <div className="flex-1 relative">
        {loading && (
          <div className="absolute inset-0 bg-white flex items-center justify-center z-[1000]">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent mx-auto mb-4" />
              <p className="text-gray-600 font-medium">{loadingStatus}</p>
            </div>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 bg-white flex items-center justify-center z-[1000]">
            <p className="text-red-600 font-medium text-lg">{error}</p>
          </div>
        )}

        <MapContainer
          center={[46.603354, 1.888334]}
          zoom={6}
          className="h-full w-full"
          scrollWheelZoom={true}
          minZoom={5}
          maxZoom={10}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap &copy; CartoDB'
            url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          />

          {points.length > 0 && (
            <>
              <CanvasGridLayer points={points} specialty={selectedSpecialty} opacity={opacity} />
              <HoverInfo points={points} specialty={selectedSpecialty} />
            </>
          )}
        </MapContainer>
      </div>
    </div>
  )
}
