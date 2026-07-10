'use client'

import dynamic from 'next/dynamic'
import { useState, useCallback } from 'react'
import Header, { LogoSmall } from '@/components/layout/Header'
import FilterPanel from '@/components/Filters/FilterPanel'

// Import dynamique pour eviter les erreurs SSR avec Leaflet
const DoctorMap = dynamic(() => import('@/components/Map/DoctorMap'), {
  ssr: false,
  loading: () => (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--surface-muted)',
    }}>
      <div style={{ textAlign: 'center' }}>
        <svg width="32" height="32" viewBox="0 0 24 24" className="animate-spin" style={{ marginBottom: 'var(--space-3)' }}>
          <circle cx="12" cy="12" r="10" fill="none" stroke="var(--border-default)" strokeWidth="3" />
          <path d="M22 12a10 10 0 0 0-10-10" fill="none" stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <p style={{
          fontSize: 'var(--text-sm)',
          color: 'var(--text-secondary)',
        }}>
          Chargement de la carte...
        </p>
      </div>
    </div>
  ),
})

export default function Home() {
  // Filter states
  const [travelTime, setTravelTime] = useState(20)
  const [specialty, setSpecialty] = useState<string>('all')
  const [transportMode, setTransportMode] = useState<'auto' | 'bicycle' | 'pedestrian'>('auto')

  // Filter panel state - open by default
  const [isFilterOpen, setIsFilterOpen] = useState(true)

  // Map interaction states
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null)
  const [resultCount, setResultCount] = useState(0)

  // Map ref for geolocation
  const [mapRef, setMapRef] = useState<{ geolocate: () => void } | null>(null)

  // Handlers
  const handleToggleFilter = useCallback(() => {
    setIsFilterOpen(prev => !prev)
  }, [])

  const handleAddressSelect = useCallback((lat: number, lon: number) => {
    setUserLocation([lat, lon])
    setIsFilterOpen(false) // Close filter panel after selection
  }, [])

  const handleGeolocate = useCallback(() => {
    if (mapRef?.geolocate) {
      mapRef.geolocate()
    }
    setIsFilterOpen(false)
  }, [mapRef])

  const handleMapClick = useCallback((lat: number, lon: number) => {
    setUserLocation([lat, lon])
  }, [])

  return (
    <div className="app-container">
      <Header />

      {/* Map container - fills remaining space */}
      <div className="map-container">
        <DoctorMap
          travelTime={travelTime}
          specialty={specialty}
          transportMode={transportMode}
          userLocation={userLocation}
          onLocationSelect={handleMapClick}
          onResultCount={setResultCount}
          onMapReady={setMapRef}
        />


        {/* Mobile logo + result counter */}
        <div className="mobile-top-badge" style={{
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
          {/* Logo badge */}
          <div style={{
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

          {/* Result counter - shown when we have results */}
          {userLocation && resultCount > 0 && !isFilterOpen && (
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
                {resultCount} medecin{resultCount > 1 ? 's' : ''} trouve{resultCount > 1 ? 's' : ''}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Filter Panel - bottom sheet on mobile, sidebar on desktop */}
      <FilterPanel
        isOpen={isFilterOpen}
        onToggle={handleToggleFilter}
        travelTime={travelTime}
        setTravelTime={setTravelTime}
        specialty={specialty}
        setSpecialty={setSpecialty}
        transportMode={transportMode}
        setTransportMode={setTransportMode}
        onAddressSelect={handleAddressSelect}
        onGeolocate={handleGeolocate}
      />

      {/* Responsive CSS */}
      <style jsx global>{`
        .app-container {
          height: 100dvh;
          height: 100vh; /* fallback */
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .map-container {
          flex: 1;
          position: relative;
          min-height: 0; /* Fix for flexbox */
        }

        .mobile-only {
          display: block;
        }
        .desktop-only {
          display: none;
        }
        .mobile-top-badge {
          display: flex;
        }

        @media (min-width: 768px) {
          .mobile-only {
            display: none;
          }
          .desktop-only {
            display: block;
          }
          .mobile-top-badge {
            display: none;
          }
        }

        /* Fix for mobile browsers with dynamic viewport */
        @supports (height: 100dvh) {
          .app-container {
            height: 100dvh;
          }
        }
      `}</style>
    </div>
  )
}
