export function SpecialtyOption({ label = 'cardiologue', selected = false, onClick, className, style } = {}) {
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        padding: '6px 10px',
        cursor: 'pointer',
        background: selected ? 'var(--brand-primary-tint)' : 'transparent',
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        fontSize: 12,
        letterSpacing: '-0.03em',
        color: selected ? 'var(--brand-primary)' : 'var(--text-primary)',
        ...style,
      }}
    >
      {label}
    </div>
  );
}
export default SpecialtyOption;
