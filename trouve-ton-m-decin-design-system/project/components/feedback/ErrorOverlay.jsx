// Intentional addition — no error/negative state exists in the source file, and
// none of its colors are suited to one. Introduces --color-error (see tokens/colors.css),
// derived in oklch to match the lightness/chroma weight of the brand indigo rather
// than importing a generic framework red.
export function ErrorOverlay({ message = "Une erreur est survenue. Réessayez.", className, style } = {}) {
  return (
    <div className={className} style={{
      display: 'flex', alignItems: 'center', gap: 8,
      background: 'var(--surface-error-tint)', boxShadow: 'inset 0 0 0 1px var(--color-error)',
      padding: '10px 12px', width: 'fit-content',
      fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em', color: 'var(--text-error)',
      ...style,
    }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--color-error)" strokeWidth="2" style={{ flexShrink: 0 }}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5M12 16h.01" strokeLinecap="round" />
      </svg>
      {message}
    </div>
  );
}
export default ErrorOverlay;
