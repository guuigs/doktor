'use client'

import { useState, useCallback, useRef, useEffect } from 'react'

// Types
interface FilterPanelProps {
  isOpen: boolean
  onToggle: () => void
  travelTime: number
  setTravelTime: (time: number) => void
  specialty: string
  setSpecialty: (specialty: string) => void
  transportMode: 'auto' | 'bicycle' | 'pedestrian'
  setTransportMode: (mode: 'auto' | 'bicycle' | 'pedestrian') => void
  onAddressSelect: (lat: number, lon: number) => void
  onGeolocate: () => void
}

// Specialties - reorganized for clarity
const SPECIALTIES = [
  { value: 'all', label: 'Toutes les specialites' },
  { value: 'Médecin généraliste', label: 'Medecin generaliste' },
  { value: 'Cardiologue', label: 'Cardiologue' },
  { value: 'Dermatologue et vénérologue', label: 'Dermatologue' },
  { value: 'Gynécologue / Obstétricien', label: 'Gynecologue' },
  { value: 'Ophtalmologiste', label: 'Ophtalmologue' },
  { value: 'Oto-Rhino-Laryngologue (ORL) et chirurgien cervico-facial', label: 'ORL' },
  { value: 'Pédiatre', label: 'Pediatre' },
  { value: 'Psychiatre', label: 'Psychiatre' },
  { value: 'Radiologue', label: 'Radiologue' },
  { value: 'Rhumatologue', label: 'Rhumatologue' },
  { value: 'Allergologue', label: 'Allergologue' },
  { value: 'Neurologue', label: 'Neurologue' },
]

const TRANSPORT_MODES = [
  { value: 'auto', label: 'Voiture', icon: '🚗' },
  { value: 'bicycle', label: 'Velo', icon: '🚴' },
  { value: 'pedestrian', label: 'A pied', icon: '🚶' },
] as const

// BAN API types
interface BanFeature {
  properties: { label: string }
  geometry: { coordinates: [number, number] }
}

// Divider component
function Divider() {
  return (
    <div style={{
      height: '1px',
      backgroundColor: 'var(--border-default)',
      margin: 'var(--space-4) 0',
    }} />
  )
}

// Section header component
function SectionHeader({ children }: { children: React.ReactNode }) {
  return (
    <h3 style={{
      fontSize: 'var(--text-sm)',
      fontWeight: 'var(--weight-semibold)',
      color: 'var(--text-secondary)',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      margin: '0 0 var(--space-3) 0',
    }}>
      {children}
    </h3>
  )
}

// Address search component
function AddressSearch({ onSelect }: { onSelect: (lat: number, lon: number) => void }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<BanFeature[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const debounceRef = useRef<NodeJS.Timeout | null>(null)

  const searchAddress = useCallback(async (q: string) => {
    if (q.length < 3) {
      setSuggestions([])
      return
    }
    setIsLoading(true)
    try {
      const response = await fetch(
        `https://api-adresse.data.gouv.fr/search/?q=${encodeURIComponent(q)}&limit=5`
      )
      const data = await response.json()
      setSuggestions(data.features || [])
    } catch (err) {
      console.error('Erreur recherche adresse:', err)
      setSuggestions([])
    }
    setIsLoading(false)
  }, [])

  const handleInputChange = (value: string) => {
    setQuery(value)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => searchAddress(value), 300)
  }

  const handleSelect = (feature: BanFeature) => {
    const [lon, lat] = feature.geometry.coordinates
    setQuery(feature.properties.label)
    setSuggestions([])
    setIsFocused(false)
    onSelect(lat, lon)
  }

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'relative' }}>
        <input
          type="text"
          value={query}
          onChange={(e) => handleInputChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          placeholder="Rechercher une adresse..."
          className="input"
          style={{ paddingRight: 'var(--space-10)' }}
        />
        {isLoading && (
          <div style={{
            position: 'absolute',
            right: 'var(--space-4)',
            top: '50%',
            transform: 'translateY(-50%)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" className="animate-spin">
              <circle cx="12" cy="12" r="10" fill="none" stroke="var(--border-default)" strokeWidth="3" />
              <path d="M22 12a10 10 0 0 0-10-10" fill="none" stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        )}
        {!isLoading && query && (
          <button
            onClick={() => { setQuery(''); setSuggestions([]) }}
            className="touch-target"
            style={{
              position: 'absolute',
              right: '0',
              top: '0',
              bottom: '0',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 var(--space-3)',
            }}
            aria-label="Effacer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--text-tertiary)" strokeWidth="2" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Suggestions dropdown */}
      {isFocused && suggestions.length > 0 && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          background: 'var(--surface-card)',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          marginTop: 'var(--space-1)',
          zIndex: 'var(--z-dropdown)',
          overflow: 'hidden',
        }}>
          {suggestions.map((feature, idx) => (
            <button
              key={idx}
              onClick={() => handleSelect(feature)}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: 'var(--space-3) var(--space-4)',
                background: 'none',
                border: 'none',
                borderBottom: idx < suggestions.length - 1 ? '1px solid var(--border-default)' : 'none',
                cursor: 'pointer',
                fontSize: 'var(--text-sm)',
                color: 'var(--text-primary)',
                minHeight: 'var(--touch-target)',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-tertiary)" strokeWidth="2" style={{ marginRight: 'var(--space-3)', flexShrink: 0 }}>
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="truncate">{feature.properties.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// Transport mode toggle
function TransportToggle({
  value,
  onChange,
}: {
  value: 'auto' | 'bicycle' | 'pedestrian'
  onChange: (mode: 'auto' | 'bicycle' | 'pedestrian') => void
}) {
  return (
    <div style={{
      display: 'flex',
      gap: 'var(--space-2)',
      background: 'var(--surface-muted)',
      padding: 'var(--space-1)',
      borderRadius: 'var(--radius-md)',
    }}>
      {TRANSPORT_MODES.map((mode) => (
        <button
          key={mode.value}
          onClick={() => onChange(mode.value)}
          style={{
            flex: 1,
            minHeight: 'var(--touch-target-sm)',
            padding: 'var(--space-2)',
            background: value === mode.value ? 'var(--surface-card)' : 'transparent',
            border: 'none',
            borderRadius: 'var(--radius-sm)',
            boxShadow: value === mode.value ? 'var(--shadow-sm)' : 'none',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 'var(--space-1)',
            transition: 'all var(--transition-fast)',
          }}
          aria-pressed={value === mode.value}
        >
          <span style={{ fontSize: '20px' }}>{mode.icon}</span>
          <span style={{
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--weight-medium)',
            color: value === mode.value ? 'var(--text-primary)' : 'var(--text-secondary)',
          }}>
            {mode.label}
          </span>
        </button>
      ))}
    </div>
  )
}

// Time slider component
function TimeSlider({
  value,
  onChange,
}: {
  value: number
  onChange: (value: number) => void
}) {
  const progress = ((value - 5) / (60 - 5)) * 100

  return (
    <div>
      {/* Value display */}
      <div style={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 'var(--space-2)',
        marginBottom: 'var(--space-3)',
      }}>
        <span style={{
          fontSize: 'var(--text-2xl)',
          fontWeight: 'var(--weight-semibold)',
          color: 'var(--brand-primary)',
        }}>
          {value}
        </span>
        <span style={{
          fontSize: 'var(--text-base)',
          color: 'var(--text-secondary)',
        }}>
          minutes
        </span>
      </div>

      {/* Custom slider track */}
      <div style={{ position: 'relative', padding: 'var(--space-2) 0' }}>
        {/* Track background */}
        <div style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          height: '4px',
          backgroundColor: 'var(--surface-muted)',
          borderRadius: 'var(--radius-full)',
        }} />
        {/* Track fill */}
        <div style={{
          position: 'absolute',
          left: 0,
          top: '50%',
          transform: 'translateY(-50%)',
          width: `${progress}%`,
          height: '4px',
          backgroundColor: 'var(--brand-primary)',
          borderRadius: 'var(--radius-full)',
        }} />
        {/* Invisible input */}
        <input
          type="range"
          min="5"
          max="60"
          step="5"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          style={{
            position: 'relative',
            width: '100%',
            margin: 0,
            cursor: 'pointer',
          }}
          aria-label={`Temps de trajet: ${value} minutes`}
        />
      </div>

      {/* Labels */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 'var(--text-xs)',
        color: 'var(--text-tertiary)',
        marginTop: 'var(--space-1)',
      }}>
        <span>5 min</span>
        <span>60 min</span>
      </div>
    </div>
  )
}

// Specialty selector
function SpecialtySelector({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="select"
      aria-label="Choisir une specialite"
    >
      {SPECIALTIES.map((spec) => (
        <option key={spec.value} value={spec.value}>
          {spec.label}
        </option>
      ))}
    </select>
  )
}

// Main FilterPanel content
function FilterPanelContent({
  travelTime,
  setTravelTime,
  specialty,
  setSpecialty,
  transportMode,
  setTransportMode,
  onAddressSelect,
  onGeolocate,
}: Omit<FilterPanelProps, 'isOpen' | 'onToggle'>) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {/* Location section */}
      <section>
        <SectionHeader>Position</SectionHeader>
        <AddressSearch onSelect={onAddressSelect} />

        <button
          onClick={onGeolocate}
          style={{
            width: '100%',
            marginTop: 'var(--space-3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-2)',
            minHeight: 'var(--touch-target)',
            padding: 'var(--space-3)',
            background: 'var(--surface-muted)',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--weight-medium)',
            color: 'var(--text-primary)',
            fontFamily: 'var(--font-sans)',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
          </svg>
          Me geolocaliser
        </button>
      </section>

      <Divider />

      {/* Specialty section */}
      <section>
        <SectionHeader>Specialite</SectionHeader>
        <SpecialtySelector value={specialty} onChange={setSpecialty} />
      </section>

      <Divider />

      {/* Travel time section */}
      <section>
        <SectionHeader>Temps de trajet</SectionHeader>
        <TimeSlider value={travelTime} onChange={setTravelTime} />
      </section>

      <Divider />

      {/* Transport mode section */}
      <section>
        <SectionHeader>Transport</SectionHeader>
        <TransportToggle value={transportMode} onChange={setTransportMode} />
      </section>

      {/* Attribution */}
      <p style={{
        fontSize: 'var(--text-xs)',
        color: 'var(--text-tertiary)',
        textAlign: 'center',
        marginTop: 'var(--space-4)',
      }}>
        Donnees: Annuaire Sante CNAM
      </p>
    </div>
  )
}

// Main component - Bottom sheet on mobile, side drawer on desktop
export default function FilterPanel(props: FilterPanelProps) {
  const { isOpen, onToggle, ...contentProps } = props

  return (
    <>
      {/* Mobile: Bottom sheet */}
      <div
        className="filter-drawer-mobile"
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: '64px', // Always above mobile nav
          height: 'calc(100vh - 64px - 60px)', // Leave 60px space at top
          backgroundColor: 'var(--surface-card)',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 'var(--z-modal)',
          transform: isOpen ? 'translateY(0)' : 'translateY(calc(100% - 48px))', // Show only 48px toggle when closed
          transition: 'transform var(--transition-normal)',
          display: 'flex',
          flexDirection: 'column',
          borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
        }}
      >
        {/* Mobile toggle handle at top */}
        <button
          onClick={onToggle}
          aria-label={isOpen ? 'Fermer les filtres' : 'Ouvrir les filtres'}
          aria-expanded={isOpen}
          className="filter-toggle-mobile"
          style={{
            width: '100%',
            height: '48px',
            backgroundColor: 'var(--brand-primary)',
            border: 'none',
            borderRadius: 'var(--radius-lg) var(--radius-lg) 0 0',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform var(--transition-normal)',
            }}
          >
            <path d="M18 15l-6-6-6 6" />
          </svg>
        </button>

        {/* Content */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          padding: 'var(--space-4)',
        }}>
          <FilterPanelContent {...contentProps} />
        </div>
      </div>

      {/* Desktop: Side drawer panel */}
      <div
        className="filter-drawer-desktop"
        style={{
          position: 'fixed',
          left: isOpen ? 0 : '-320px',
          top: 'var(--header-height)',
          bottom: 0,
          width: '320px',
          backgroundColor: 'var(--surface-card)',
          boxShadow: isOpen ? 'var(--shadow-lg)' : 'none',
          zIndex: 'var(--z-modal)',
          transition: 'left var(--transition-normal)',
          display: 'none',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Content */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          padding: 'var(--space-4)',
        }}>
          <FilterPanelContent {...contentProps} />
        </div>
      </div>

      {/* Desktop: Toggle tab - always visible */}
      <button
        onClick={onToggle}
        aria-label={isOpen ? 'Fermer les filtres' : 'Ouvrir les filtres'}
        aria-expanded={isOpen}
        className="filter-toggle-desktop"
        style={{
          position: 'fixed',
          left: isOpen ? '320px' : '0',
          top: '50%',
          transform: 'translateY(-50%)',
          width: '32px',
          height: '64px',
          backgroundColor: 'var(--brand-primary)',
          border: 'none',
          borderRadius: '0 var(--radius-md) var(--radius-md) 0',
          boxShadow: 'var(--shadow-md)',
          cursor: 'pointer',
          zIndex: 'var(--z-modal)',
          display: 'none',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'left var(--transition-normal)',
        }}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform var(--transition-normal)',
          }}
        >
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      {/* Responsive CSS */}
      <style jsx>{`
        .filter-drawer-mobile {
          display: flex;
        }
        .filter-drawer-desktop {
          display: none !important;
        }
        .filter-toggle-desktop {
          display: none !important;
        }

        @media (min-width: 768px) {
          .filter-drawer-mobile {
            display: none !important;
          }
          .filter-drawer-desktop {
            display: flex !important;
          }
          .filter-toggle-desktop {
            display: flex !important;
          }
        }
      `}</style>
    </>
  )
}

// Export for compatibility (not used anymore but kept for safety)
export function FilterBar({
  onClick,
}: {
  onClick: () => void
  travelTime?: number
  specialty?: string
  transportMode?: 'auto' | 'bicycle' | 'pedestrian'
  hasLocation?: boolean
}) {
  // This component is no longer needed with the side drawer
  return null
}

export function FilterFAB({ onClick }: { onClick: () => void; resultCount?: number }) {
  // This component is no longer needed with the side drawer
  return null
}
