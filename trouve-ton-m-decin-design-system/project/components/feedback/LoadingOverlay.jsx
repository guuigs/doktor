// Intentional addition — no loading state exists in the source file at all,
// but the product brief describes real async work (isochrone calc, CNAM coverage
// scan) that needs one. Built from existing tokens only: white card, indigo spinner.
export function LoadingOverlay({ label = 'Chargement de la carte...', className, style } = {}) {
  return (
    <div className={className} style={{
      display: 'flex', alignItems: 'center', gap: 10,
      background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
      padding: '12px 16px', width: 'fit-content',
      fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em', color: 'var(--text-primary)',
      ...style,
    }}>
      <style>{`@keyframes dsSpin2 { to { transform: rotate(360deg); } }`}</style>
      <svg width="16" height="16" viewBox="0 0 24 24" style={{ animation: 'dsSpin2 0.8s linear infinite', flexShrink: 0 }}>
        <circle cx="12" cy="12" r="9" fill="none" stroke="var(--border-default)" strokeWidth="3" />
        <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" />
      </svg>
      {label}
    </div>
  );
}
export default LoadingOverlay;
