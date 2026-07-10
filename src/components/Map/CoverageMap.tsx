'use client'

import { useEffect, useState, useRef, useMemo } from 'react'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet.heat'
import { supabase } from '@/lib/supabase'
import 'leaflet/dist/leaflet.css'
import { LogoSmall } from '@/components/layout/Header'

// Module-level session cache (persists during session, cleared on refresh)
let sessionCache: Doctor[] | null = null

const SPECIALTIES: Record<string, string> = {
  'all': 'Toutes specialites',
  'Médecin généraliste': 'Medecin generaliste',
  'Cardiologue': 'Cardiologue',
  'Dermatologue et vénérologue': 'Dermatologue',
  'Radiologue': 'Radiologue',
  'Gynécologue / Obstétricien': 'Gynecologue',
  'Pédiatre': 'Pediatre',
  'Ophtalmologiste': 'Ophtalmologue',
  'Psychiatre': 'Psychiatre',
}

interface Doctor {
  id: string
  lat: number
  lon: number
  specialty: string
}

// Cache localStorage (24h)
const CACHE_KEY = 'doktor_doctors_cache'
const CACHE_DURATION = 24 * 60 * 60 * 1000

interface CacheData {
  timestamp: number
  doctors: Doctor[]
}

function getCachedDoctors(): Doctor[] | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY)
    if (!cached) return null

    const data: CacheData = JSON.parse(cached)
    const age = Date.now() - data.timestamp

    if (age > CACHE_DURATION) {
      localStorage.removeItem(CACHE_KEY)
      return null
    }

    return data.doctors
  } catch {
    return null
  }
}

function setCachedDoctors(doctors: Doctor[]): void {
  try {
    const data: CacheData = {
      timestamp: Date.now(),
      doctors
    }
    localStorage.setItem(CACHE_KEY, JSON.stringify(data))
  } catch (e) {
    console.warn('Cache write failed:', e)
  }
}

// Monochrome indigo gradient (from design system)
// Dark indigo (high density) -> Light indigo -> White (low density)
const HEAT_GRADIENT = {
  0.0: '#FFFFFF',   // white - no doctors
  0.2: '#F4F4F4',   // gray-50
  0.4: '#D1CEFF',   // indigo-100 (tint)
  0.6: '#8A83F2',   // indigo-300 (soft)
  0.8: '#352CB8',   // indigo-500 (primary)
  1.0: '#110C65',   // indigo-900 (strong)
}

// Composant Heatmap avec leaflet.heat
function HeatmapLayer({
  doctors,
  radius,
  blur,
  maxIntensity
}: {
  doctors: Doctor[]
  radius: number
  blur: number
  maxIntensity: number
}) {
  const map = useMap()
  const heatLayerRef = useRef<L.Layer | null>(null)

  useEffect(() => {
    if (heatLayerRef.current) {
      map.removeLayer(heatLayerRef.current)
    }

    if (doctors.length === 0) return

    const points: [number, number, number][] = doctors.map(d => [d.lat, d.lon, 1])

    const heatLayer = L.heatLayer(points, {
      radius,
      blur,
      maxZoom: 10,
      max: maxIntensity,
      gradient: HEAT_GRADIENT,
      minOpacity: 0.4,
    })

    heatLayer.addTo(map)
    heatLayerRef.current = heatLayer

    return () => {
      if (heatLayerRef.current) {
        map.removeLayer(heatLayerRef.current)
      }
    }
  }, [map, doctors, radius, blur, maxIntensity])

  return null
}

// Legend colors matching the gradient
const LEGEND_COLORS = [
  '#110C65',  // strong
  '#352CB8',  // primary
  '#8A83F2',  // soft
  '#D1CEFF',  // tint
  '#F4F4F4',  // gray
  '#FFFFFF',  // white
]

// Loading indicator component
function LoadingOverlay({ status }: { status: string }) {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 'var(--z-modal)',
    }}>
      <div style={{ textAlign: 'center', padding: 'var(--space-4)' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" className="animate-spin" style={{ marginBottom: 'var(--space-4)' }}>
          <circle cx="12" cy="12" r="9" fill="none" stroke="var(--border-default)" strokeWidth="3" />
          <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <p style={{
          fontSize: 'var(--text-base)',
          fontWeight: 'var(--weight-medium)',
          color: 'var(--text-primary)',
          margin: 0,
        }}>
          {status}
        </p>
      </div>
    </div>
  )
}

// Error overlay component
function ErrorOverlay({ message }: { message: string }) {
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundColor: 'var(--surface-card)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 'var(--z-modal)',
      padding: 'var(--space-4)',
    }}>
      <p style={{
        fontSize: 'var(--text-base)',
        fontWeight: 'var(--weight-medium)',
        color: 'var(--text-error)',
        textAlign: 'center',
        margin: 0,
      }}>
        {message}
      </p>
    </div>
  )
}

export default function CoverageMap() {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(true)
  const [loadingStatus, setLoadingStatus] = useState('')
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')
  const [error, setError] = useState<string | null>(null)

  const radius = 5
  const blur = 8
  const maxIntensity = 3

  // Charger tous les medecins geocodes
  useEffect(() => {
    async function loadDoctors() {
      setLoading(true)
      setError(null)

      // Check session cache first (fastest)
      if (sessionCache && sessionCache.length > 0) {
        console.log(`Loaded ${sessionCache.length} doctors from session cache`)
        setDoctors(sessionCache)
        setFilteredDoctors(sessionCache)
        setLoading(false)
        return
      }

      // Then check localStorage cache
      const cached = getCachedDoctors()
      if (cached && cached.length > 0) {
        console.log(`Loaded ${cached.length} doctors from localStorage cache`)
        setLoadingStatus('Chargement depuis le cache...')
        sessionCache = cached // Store in session cache
        setDoctors(cached)
        setFilteredDoctors(cached)
        setLoading(false)
        return
      }

      try {
        setLoadingStatus('Comptage des medecins...')

        const { count } = await supabase
          .from('doctors')
          .select('*', { count: 'exact', head: true })
          .not('lat', 'is', null)

        if (!count || count === 0) {
          setError('Aucun medecin geocode trouve.')
          setLoading(false)
          return
        }

        setLoadingStatus(`Chargement de ${count.toLocaleString()} medecins...`)

        const allDoctors: Doctor[] = []
        const batchSize = 1000
        let offset = 0

        while (offset < count) {
          const { data, error: fetchError } = await supabase
            .from('doctors')
            .select('id, lat, lon, specialty')
            .not('lat', 'is', null)
            .range(offset, offset + batchSize - 1)

          if (fetchError) {
            console.error('Fetch error:', fetchError)
            break
          }

          if (!data || data.length === 0) break

          allDoctors.push(...data)
          offset += batchSize
          setLoadingStatus(`${allDoctors.length.toLocaleString()} / ${count.toLocaleString()} medecins...`)
        }

        console.log(`Loaded ${allDoctors.length} doctors from Supabase`)
        sessionCache = allDoctors // Store in session cache
        setCachedDoctors(allDoctors)
        setDoctors(allDoctors)
        setFilteredDoctors(allDoctors)

      } catch (err) {
        console.error('Erreur:', err)
        setError('Erreur de chargement des donnees')
      }

      setLoading(false)
    }

    loadDoctors()
  }, [])

  // Filtrer par specialite
  useEffect(() => {
    if (selectedSpecialty === 'all') {
      setFilteredDoctors(doctors)
    } else {
      setFilteredDoctors(doctors.filter(d => d.specialty === selectedSpecialty))
    }
  }, [doctors, selectedSpecialty])

  return (
    <div style={{ height: '100%', width: '100%', position: 'relative' }}>
      {/* Loading overlay */}
      {loading && <LoadingOverlay status={loadingStatus} />}

      {/* Error overlay */}
      {error && <ErrorOverlay message={error} />}

      {/* Mobile logo + Stats badge - top center */}
      <div className="coverage-top-badge" style={{
        position: 'absolute',
        top: 'var(--space-4)',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 'var(--space-2)',
        zIndex: 'var(--z-dropdown)',
      }}>
        {/* Logo badge - mobile only */}
        <div className="coverage-logo" style={{
          backgroundColor: 'var(--surface-card)',
          padding: 'var(--space-2)',
          borderRadius: 'var(--radius-full)',
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--brand-primary)',
        }}>
          <LogoSmall />
        </div>

        {/* Stats badge */}
        {!loading && filteredDoctors.length > 0 && (
          <div style={{
            backgroundColor: 'var(--surface-card)',
            padding: 'var(--space-2) var(--space-4)',
            borderRadius: 'var(--radius-full)',
            boxShadow: 'var(--shadow-md)',
          }}>
            <span style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--weight-semibold)',
              color: 'var(--text-primary)',
            }}>
              {filteredDoctors.length.toLocaleString()} medecins
            </span>
          </div>
        )}
      </div>

      {/* Specialty filter - mobile: bottom left above nav, desktop: top left */}
      <div className="coverage-filter" style={{
        position: 'absolute',
        zIndex: 'var(--z-dropdown)',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-md)',
        padding: 'var(--space-3)',
      }}>
        <label style={{
          display: 'block',
          fontSize: 'var(--text-xs)',
          fontWeight: 'var(--weight-medium)',
          color: 'var(--text-secondary)',
          marginBottom: 'var(--space-2)',
        }}>
          Specialite
        </label>
        <select
          value={selectedSpecialty}
          onChange={(e) => setSelectedSpecialty(e.target.value)}
          style={{
            width: '100%',
            minHeight: 'var(--touch-target)',
            fontFamily: 'var(--font-sans)',
            fontSize: 'var(--text-base)',
            fontWeight: 'var(--weight-medium)',
            padding: 'var(--space-2) var(--space-3)',
            backgroundColor: 'var(--surface-muted)',
            border: '1px solid var(--border-default)',
            borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
          }}
        >
          {Object.entries(SPECIALTIES).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      </div>

      {/* Legend - mobile: bottom center, desktop: bottom right */}
      <div className="coverage-legend" style={{
        position: 'absolute',
        backgroundColor: 'var(--surface-card)',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-md)',
        padding: 'var(--space-3)',
        zIndex: 'var(--z-dropdown)',
      }}>
        <div style={{
          fontSize: 'var(--text-xs)',
          fontWeight: 'var(--weight-medium)',
          color: 'var(--text-secondary)',
          marginBottom: 'var(--space-2)',
        }}>
          Densite medicale
        </div>
        <div style={{ display: 'flex', height: '20px', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
          {LEGEND_COLORS.map((color, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                backgroundColor: color,
                boxShadow: color === '#FFFFFF' ? 'inset 0 0 0 1px var(--border-default)' : 'none',
              }}
            />
          ))}
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 'var(--text-xs)',
          color: 'var(--text-secondary)',
          marginTop: 'var(--space-1)',
        }}>
          <span>forte</span>
          <span>faible</span>
        </div>
      </div>

      <MapContainer
        center={[46.603354, 1.888334]}
        zoom={6}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
        zoomControl={false}
        minZoom={5}
        maxZoom={12}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filteredDoctors.length > 0 && (
          <HeatmapLayer
            doctors={filteredDoctors}
            radius={radius}
            blur={blur}
            maxIntensity={maxIntensity}
          />
        )}
      </MapContainer>

      {/* Responsive positioning CSS */}
      <style jsx>{`
        .coverage-filter {
          left: var(--space-4);
          right: var(--space-4);
          bottom: calc(64px + var(--space-4) + env(safe-area-inset-bottom));
          min-width: auto;
        }
        .coverage-legend {
          display: none;
        }
        .coverage-logo {
          display: flex;
        }

        @media (min-width: 768px) {
          .coverage-filter {
            left: var(--space-5);
            right: auto;
            top: var(--space-5);
            bottom: auto;
            min-width: 200px;
          }
          .coverage-legend {
            display: block;
            right: var(--space-5);
            bottom: var(--space-5);
            width: 180px;
          }
          .coverage-logo {
            display: none;
          }
        }
      `}</style>
    </div>
  )
}
