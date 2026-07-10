'use client'

import { useEffect, useState, useCallback, useRef, useImperativeHandle, forwardRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, GeoJSON, useMapEvents, useMap } from 'react-leaflet'
import L from 'leaflet'
import dynamic from 'next/dynamic'
import { fetchIsochrone } from '@/lib/valhalla'
import { Doctor, fetchDoctorsInZone } from '@/lib/doctors'
import type { Feature, Polygon } from 'geojson'

// Import dynamique pour eviter les erreurs SSR avec leaflet.markercluster
const MarkerCluster = dynamic(() => import('./MarkerCluster'), { ssr: false })

// Custom diamond marker icon (properly centered losange)
const createDiamondIcon = () => {
  const svg = `
    <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
      <polygon points="10,1 19,10 10,19 1,10" fill="#352CB8"/>
    </svg>
  `
  return L.divIcon({
    html: svg,
    className: 'doctor-marker',
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -10],
  })
}

// User location marker
const createUserIcon = () => {
  const svg = `
    <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <circle cx="16" cy="16" r="14" fill="#110C65"/>
      <circle cx="16" cy="16" r="6" fill="#fff"/>
    </svg>
  `
  return L.divIcon({
    html: svg,
    className: 'user-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
    popupAnchor: [0, -16],
  })
}

const doctorIcon = createDiamondIcon()
const userIcon = createUserIcon()

interface DoctorMapProps {
  travelTime: number
  specialty: string
  transportMode: 'auto' | 'bicycle' | 'pedestrian'
  userLocation: [number, number] | null
  onLocationSelect: (lat: number, lon: number) => void
  onResultCount: (count: number) => void
  onMapReady?: (ref: { geolocate: () => void }) => void
}

// Map click handler
function MapClickHandler({ onLocationSelect }: { onLocationSelect: (lat: number, lon: number) => void }) {
  useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng.lat, e.latlng.lng)
    },
  })
  return null
}

// Geolocation handler
function GeolocationHandler({ onLocate, onMapReady }: {
  onLocate: (lat: number, lon: number) => void
  onMapReady?: (ref: { geolocate: () => void }) => void
}) {
  const map = useMap()

  const geolocate = useCallback(() => {
    map.locate({ setView: true, maxZoom: 13 })
  }, [map])

  useEffect(() => {
    const onLocationFound = (e: L.LocationEvent) => {
      onLocate(e.latlng.lat, e.latlng.lng)
    }

    map.on('locationfound', onLocationFound)
    return () => {
      map.off('locationfound', onLocationFound)
    }
  }, [map, onLocate])

  useEffect(() => {
    if (onMapReady) {
      onMapReady({ geolocate })
    }
  }, [onMapReady, geolocate])

  return null
}

// Map position controller
function MapController({ position }: { position: [number, number] | null }) {
  const map = useMap()

  useEffect(() => {
    if (position) {
      map.flyTo(position, 13, { duration: 0.8 })
    }
  }, [map, position])

  return null
}

// Loading indicator
function LoadingIndicator() {
  return (
    <div style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      zIndex: 'var(--z-dropdown)',
      backgroundColor: 'var(--surface-card)',
      padding: 'var(--space-4) var(--space-6)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-3)',
    }}>
      <svg width="20" height="20" viewBox="0 0 24 24" className="animate-spin">
        <circle cx="12" cy="12" r="10" fill="none" stroke="var(--border-default)" strokeWidth="3" />
        <path d="M22 12a10 10 0 0 0-10-10" fill="none" stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <span style={{
        fontSize: 'var(--text-sm)',
        fontWeight: 'var(--weight-medium)',
        color: 'var(--text-primary)',
      }}>
        Calcul de la zone...
      </span>
    </div>
  )
}

// No results overlay
function NoResultsOverlay({ specialty }: { specialty: string }) {
  const specialtyLabel = specialty === 'all' ? 'medecins' : specialty.toLowerCase()
  return (
    <div style={{
      position: 'absolute',
      top: 'var(--space-4)',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 'var(--z-dropdown)',
      backgroundColor: 'var(--surface-card)',
      padding: 'var(--space-4) var(--space-5)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-md)',
      textAlign: 'center',
      maxWidth: '300px',
      width: 'calc(100% - var(--space-8))',
    }}>
      <div style={{
        width: '40px',
        height: '40px',
        margin: '0 auto var(--space-3)',
        backgroundColor: 'var(--color-gray-100)',
        borderRadius: 'var(--radius-full)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-tertiary)" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
          <path d="M8 11h6" />
        </svg>
      </div>
      <p style={{
        fontSize: 'var(--text-base)',
        fontWeight: 'var(--weight-semibold)',
        color: 'var(--text-primary)',
        margin: '0 0 var(--space-2) 0',
      }}>
        Aucun resultat
      </p>
      <p style={{
        fontSize: 'var(--text-sm)',
        color: 'var(--text-secondary)',
        margin: 0,
        lineHeight: 'var(--leading-relaxed)',
      }}>
        Aucun {specialtyLabel} trouve dans cette zone. Essayez d&apos;augmenter le temps de trajet ou de changer la position.
      </p>
    </div>
  )
}

// Onboarding overlay when no location selected - centered on page
function OnboardingOverlay({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      zIndex: 'var(--z-dropdown)',
      backgroundColor: 'var(--surface-card)',
      padding: 'var(--space-5)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-lg)',
      textAlign: 'center',
      maxWidth: '300px',
      width: 'calc(100% - var(--space-8))',
    }}>
      <p style={{
        fontSize: 'var(--text-base)',
        color: 'var(--text-secondary)',
        margin: '0 0 var(--space-4) 0',
        lineHeight: 'var(--leading-relaxed)',
      }}>
        Touchez la carte ou utilisez les filtres pour definir votre position de recherche
      </p>
      <button
        onClick={onDismiss}
        className="btn"
        style={{
          width: '100%',
          minHeight: 'var(--touch-target)',
        }}
      >
        J&apos;ai compris
      </button>
    </div>
  )
}

export default function DoctorMap({
  travelTime,
  specialty,
  transportMode,
  userLocation,
  onLocationSelect,
  onResultCount,
  onMapReady,
}: DoctorMapProps) {
  const [isochrone, setIsochrone] = useState<Feature<Polygon> | null>(null)
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showOnboarding, setShowOnboarding] = useState(true)

  // Compute isochrone and fetch doctors when location or filters change
  useEffect(() => {
    if (!userLocation) {
      setIsochrone(null)
      setFilteredDoctors([])
      onResultCount(0)
      return
    }

    const computeIsochroneAndFetchDoctors = async () => {
      setLoading(true)
      setError(null)
      try {
        const isochroneData = await fetchIsochrone(
          userLocation[0],
          userLocation[1],
          travelTime,
          transportMode
        )
        setIsochrone(isochroneData)

        const doctors = await fetchDoctorsInZone(isochroneData, specialty)
        setFilteredDoctors(doctors)
      } catch (err) {
        console.error('Erreur:', err)
        setError('Erreur lors du calcul de la zone')
        setIsochrone(null)
        setFilteredDoctors([])
      } finally {
        setLoading(false)
      }
    }

    computeIsochroneAndFetchDoctors()
  }, [userLocation, travelTime, transportMode, specialty, onResultCount])

  // Update result count
  const handleUniqueDoctorsCount = useCallback((count: number) => {
    onResultCount(count)
  }, [onResultCount])

  // Default center: France
  const defaultCenter: [number, number] = [46.603354, 1.888334]
  const defaultZoom = 6

  // Isochrone style with rounded edges
  const isochroneStyle = {
    fillColor: '#352CB8',
    fillOpacity: 0.12,
    color: '#352CB8',
    weight: 3,
    opacity: 0.6,
    lineJoin: 'round' as const,
    lineCap: 'round' as const,
  }

  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      {/* Loading indicator */}
      {loading && <LoadingIndicator />}

      {/* Onboarding when no location */}
      {!userLocation && !loading && showOnboarding && (
        <OnboardingOverlay onDismiss={() => setShowOnboarding(false)} />
      )}

      {/* Error message */}
      {error && (
        <div style={{
          position: 'absolute',
          top: 'var(--space-4)',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 'var(--z-dropdown)',
          backgroundColor: '#FEE2E2',
          padding: 'var(--space-3) var(--space-4)',
          borderRadius: 'var(--radius-md)',
        }}>
          <span style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--text-error)',
          }}>
            {error}
          </span>
        </div>
      )}

      {/* No results message */}
      {userLocation && !loading && !error && isochrone && filteredDoctors.length === 0 && (
        <NoResultsOverlay specialty={specialty} />
      )}

      <MapContainer
        center={userLocation || defaultCenter}
        zoom={userLocation ? 13 : defaultZoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onLocationSelect={onLocationSelect} />
        <GeolocationHandler onLocate={onLocationSelect} onMapReady={onMapReady} />
        <MapController position={userLocation} />

        {/* User location marker */}
        {userLocation && (
          <Marker position={userLocation} icon={userIcon}>
            <Popup>
              <div style={{
                padding: 'var(--space-3)',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--weight-medium)',
              }}>
                Votre position
              </div>
            </Popup>
          </Marker>
        )}

        {/* Isochrone zone */}
        {isochrone && (
          <GeoJSON
            key={JSON.stringify(isochrone)}
            data={isochrone}
            style={isochroneStyle}
          />
        )}

        {/* Doctor markers with clustering */}
        <MarkerCluster
          doctors={filteredDoctors}
          icon={doctorIcon}
          onUniqueDoctorsCount={handleUniqueDoctorsCount}
        />
      </MapContainer>
    </div>
  )
}
