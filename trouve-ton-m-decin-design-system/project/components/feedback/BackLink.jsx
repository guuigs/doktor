// Intentional addition — matches the Header's 14px SemiBold nav-link styling so
// it reads as part of the same navigation system.
export function BackLink({ label = 'Recherche', onClick, className, style } = {}) {
  return (
    <button
      className={className}
      onClick={onClick}
      style={{
        all: 'unset', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6,
        fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14, letterSpacing: '-0.03em', color: 'var(--text-primary)',
        ...style,
      }}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </button>
  );
}
export default BackLink;
