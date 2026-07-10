// Intentional addition — the source only shows the transport toggle as plain text
// (gray = default, indigo = active) with no visible hit-target. This promotes that
// pattern into a real, clickable button using the exact same colors/type.
export function TransportButton({ label = 'Voiture', active = false, onClick, className, style } = {}) {
  return (
    <button
      className={className}
      onClick={onClick}
      style={{
        font: 'inherit',
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        fontSize: 12,
        letterSpacing: '-0.03em',
        lineHeight: '100%',
        background: 'none',
        border: 'none',
        padding: '4px 2px',
        cursor: 'pointer',
        color: active ? 'var(--brand-primary)' : 'var(--text-secondary)',
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {label}
    </button>
  );
}
export default TransportButton;
