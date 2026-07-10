// Intentional addition — source shows "me géolocaliser" as plain black text with no
// icon and no visible affordance that it's clickable. Button-ized with a simple
// crosshair/locate glyph (no icon set exists in the source; this is the flagged
// Lucide-style substitute noted in readme.md's Iconography section).
export function GeolocationButton({ label = 'me géolocaliser', onClick, className, style } = {}) {
  return (
    <button
      className={className}
      onClick={onClick}
      style={{
        all: 'unset',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        fontSize: 10,
        letterSpacing: '-0.03em',
        color: 'var(--text-primary)',
        ...style,
      }}
    >
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3" strokeLinecap="round" />
      </svg>
      {label}
    </button>
  );
}
export default GeolocationButton;
