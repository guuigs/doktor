'use client'

import dynamic from 'next/dynamic'
import Header from '@/components/layout/Header'

// Import dynamique car Leaflet necessite window
const CoverageMap = dynamic(
  () => import('@/components/Map/CoverageMap'),
  {
    ssr: false,
    loading: () => (
      <div style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--surface-muted)',
      }}>
        <div style={{ textAlign: 'center' }}>
          <svg width="32" height="32" viewBox="0 0 24 24" className="animate-spin" style={{ marginBottom: 'var(--space-4)' }}>
            <circle cx="12" cy="12" r="9" fill="none" stroke="var(--border-default)" strokeWidth="3" />
            <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <p style={{
            fontSize: 'var(--text-base)',
            fontWeight: 'var(--weight-medium)',
            color: 'var(--text-secondary)',
          }}>
            Chargement de la carte...
          </p>
        </div>
      </div>
    )
  }
)

export default function CoveragePage() {
  return (
    <div className="app-container">
      <Header />

      {/* Map container - fills remaining space */}
      <div className="map-container">
        <CoverageMap />
      </div>

      {/* Responsive CSS */}
      <style jsx global>{`
        .app-container {
          height: 100dvh;
          height: 100vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .map-container {
          flex: 1;
          position: relative;
          min-height: 0;
        }

        @supports (height: 100dvh) {
          .app-container {
            height: 100dvh;
          }
        }
      `}</style>
    </div>
  )
}
