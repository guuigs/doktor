'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Logo SVG component (small version for mobile badge)
export function LogoSmall() {
  return (
    <svg width="21" height="21" viewBox="0 0 24 25" fill="none">
      <path
        d="M 15.999 0 L 19.499 5.5 L 23.499 7 L 23.999 14.5 L 19.499 21.5 L 12.499 24.999 L 2.999 22.5 L 0 18.5 L 3.499 14.5 L 0 10 L 4.999 4 L 7.999 6.5 L 8.999 0 L 15.999 0 Z M 17.399 8 C 16.295 8 15.399 8.895 15.399 10 C 15.399 11.105 17.399 15 17.399 15 C 17.399 15 19.399 11.105 19.399 10 C 19.399 8.895 18.504 8 17.399 8 Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

// Logo SVG component (normal size)
function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 25" fill="none">
      <path
        d="M 15.999 0 L 19.499 5.5 L 23.499 7 L 23.999 14.5 L 19.499 21.5 L 12.499 24.999 L 2.999 22.5 L 0 18.5 L 3.499 14.5 L 0 10 L 4.999 4 L 7.999 6.5 L 8.999 0 L 15.999 0 Z M 17.399 8 C 16.295 8 15.399 8.895 15.399 10 C 15.399 11.105 17.399 15 17.399 15 C 17.399 15 19.399 11.105 19.399 10 C 19.399 8.895 18.504 8 17.399 8 Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </svg>
  )
}

// Search icon
function SearchIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? 'var(--brand-primary)' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </svg>
  )
}

// Map icon
function MapIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? 'var(--brand-primary)' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
      <line x1="8" y1="2" x2="8" y2="18" />
      <line x1="16" y1="6" x2="16" y2="22" />
    </svg>
  )
}

export default function Header() {
  const pathname = usePathname()
  const isSearchPage = pathname === '/'
  const isCoveragePage = pathname === '/coverage'

  return (
    <>
      {/* Desktop Header only */}
      <header style={{
        display: 'none',
        width: '100%',
        height: 'var(--header-height)',
        backgroundColor: 'var(--surface-card)',
        borderBottom: '1px solid var(--border-default)',
        padding: '0 var(--space-5)',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        zIndex: 'var(--z-sticky)',
      }}
      className="desktop-header"
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-3)',
            textDecoration: 'none',
            color: 'var(--brand-primary)',
          }}
        >
          <Logo />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{
              fontSize: 'var(--text-xs)',
              fontWeight: 'var(--weight-medium)',
              lineHeight: 'var(--leading-tight)',
            }}>
              Trouve ton
            </span>
            <span style={{
              fontSize: 'var(--text-base)',
              fontWeight: 'var(--weight-semibold)',
              lineHeight: 'var(--leading-tight)',
            }}>
              Medecin
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav style={{ display: 'flex', gap: 'var(--space-6)' }}>
          <Link
            href="/"
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--weight-semibold)',
              color: isSearchPage ? 'var(--text-primary)' : 'var(--text-secondary)',
              textDecoration: 'none',
              padding: 'var(--space-2) 0',
              borderBottom: isSearchPage ? '2px solid var(--brand-primary)' : '2px solid transparent',
              transition: 'all var(--transition-fast)',
            }}
          >
            Trouver un medecin
          </Link>
          <Link
            href="/coverage"
            style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--weight-semibold)',
              color: isCoveragePage ? 'var(--text-primary)' : 'var(--text-secondary)',
              textDecoration: 'none',
              padding: 'var(--space-2) 0',
              borderBottom: isCoveragePage ? '2px solid var(--brand-primary)' : '2px solid transparent',
              transition: 'all var(--transition-fast)',
            }}
          >
            Carte de couverture
          </Link>
        </nav>
      </header>

      {/* Mobile Bottom Navigation */}
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: '64px',
        backgroundColor: 'var(--surface-card)',
        borderTop: '1px solid var(--border-default)',
        display: 'flex',
        zIndex: 9999,
        paddingBottom: 'env(safe-area-inset-bottom)',
      }}
      className="mobile-nav"
      >
        <Link
          href="/"
          aria-current={isSearchPage ? 'page' : undefined}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-1)',
            textDecoration: 'none',
            color: isSearchPage ? 'var(--brand-primary)' : 'var(--text-secondary)',
            transition: 'color var(--transition-fast)',
          }}
        >
          <SearchIcon active={isSearchPage} />
          <span style={{
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--weight-medium)',
          }}>
            Recherche
          </span>
        </Link>
        <Link
          href="/coverage"
          aria-current={isCoveragePage ? 'page' : undefined}
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-1)',
            textDecoration: 'none',
            color: isCoveragePage ? 'var(--brand-primary)' : 'var(--text-secondary)',
            transition: 'color var(--transition-fast)',
          }}
        >
          <MapIcon active={isCoveragePage} />
          <span style={{
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--weight-medium)',
          }}>
            Couverture
          </span>
        </Link>
      </nav>

      {/* CSS for responsive display */}
      <style jsx global>{`
        .desktop-header { display: none !important; }
        .mobile-nav { display: flex !important; }

        @media (min-width: 768px) {
          .desktop-header { display: flex !important; }
          .mobile-nav { display: none !important; }
        }
      `}</style>
    </>
  )
}
