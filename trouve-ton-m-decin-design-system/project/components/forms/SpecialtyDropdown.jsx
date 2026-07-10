import { SpecialtyOption } from './SpecialtyOption.jsx';

// Intentional addition — the source's FilterPanel picks specialties via an inline
// checkbox grid (13 shown, 39 in the real product). A searchable dropdown is the
// more scalable pattern for 39 items across categories; built as an ALTERNATE
// component using the same tokens, not a replacement — keep FilterPanel's checkbox
// grid as the sourced default and reach for this only if a screen needs it.
export function SpecialtyDropdown({
  open = false,
  selected = null,
  categories = [{ label: 'MÉDECINE GÉNÉRALE', options: ['médecin généraliste'] }, { label: 'SPÉCIALITÉS', options: ['cardiologue', 'dermatologue', 'gynécologue', 'ophtalmologue', 'ORL', 'pédiatre'] }],
  searchValue = '',
  onSearchChange,
  onSelect,
  onToggle,
  className,
  style,
} = {}) {
  const filtered = categories
    .map((c) => ({ ...c, options: c.options.filter((o) => o.toLowerCase().includes(searchValue.toLowerCase())) }))
    .filter((c) => c.options.length > 0);

  return (
    <div className={className} style={{ width: 280, fontFamily: 'var(--font-sans)', position: 'relative', ...style }}>
      <div
        onClick={onToggle}
        style={{
          background: 'var(--surface-muted)',
          padding: '8px 10px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
          fontWeight: 500,
          fontSize: 12,
          letterSpacing: '-0.03em',
          color: selected ? 'var(--text-primary)' : 'var(--text-placeholder)',
        }}
      >
        <span>{selected ?? 'Toutes spécialités'}</span>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2"
          style={{ transform: open ? 'rotate(180deg)' : 'none' }}>
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {open && (
        <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, background: '#fff', boxShadow: 'inset 0 0 0 1px var(--border-default), 0 8px 24px rgba(0,0,0,0.08)', zIndex: 5, maxHeight: 260, overflowY: 'auto' }}>
          <div style={{ padding: 8 }}>
            <input
              value={searchValue}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
              placeholder="Rechercher..."
              style={{ all: 'unset', width: '100%', boxSizing: 'border-box', background: 'var(--surface-muted)', padding: '6px 8px', fontFamily: 'inherit', fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em' }}
            />
          </div>
          <SpecialtyOption label="Toutes spécialités" selected={selected === null} onClick={() => onSelect && onSelect(null)} />
          {filtered.length === 0 ? (
            <div style={{ padding: '10px', fontSize: 10, color: 'var(--text-secondary)' }}>Aucune spécialité trouvée</div>
          ) : (
            filtered.map((cat) => (
              <div key={cat.label}>
                <div style={{ padding: '8px 10px 4px', fontSize: 8, fontWeight: 600, letterSpacing: '-0.03em', color: 'var(--text-secondary)' }}>{cat.label}</div>
                {cat.options.map((o) => (
                  <SpecialtyOption key={o} label={o} selected={selected === o} onClick={() => onSelect && onSelect(o)} />
                ))}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
export default SpecialtyDropdown;
