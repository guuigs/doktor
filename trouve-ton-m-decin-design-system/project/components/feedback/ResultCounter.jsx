// Intentional addition — reuses the exact chip styling already established by
// Phonenumber (white fill, 0.5px inset gray border) for a second real need:
// surfacing result/stat counts on both the search and coverage screens.
export function ResultCounter({ label = '12 médecins dans la zone', className, style } = {}) {
  return (
    <div className={className} style={{
      display: 'inline-flex', alignItems: 'center',
      background: '#fff', boxShadow: 'inset 0 0 0 0.5px var(--border-default)',
      padding: '4px 8px', width: 'fit-content',
      fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 11, letterSpacing: '-0.03em', color: 'var(--text-primary)',
      ...style,
    }}>
      {label}
    </div>
  );
}
export default ResultCounter;
