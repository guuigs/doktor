// Intentional addition — the source only shows the search field in its empty state
// ("Rechercher une adresse..." placeholder). Real address autocomplete needs typing/
// loading/filled states and a suggestions list; built here with the exact input
// styling from FilterPanel (gray-50 fill, 12px medium, no border/radius).
const baseField = {
  fontFamily: 'var(--font-sans)',
  fontWeight: 500,
  fontSize: 12,
  letterSpacing: '-0.03em',
  lineHeight: '100%',
  background: 'var(--surface-muted)',
  border: 'none',
  outline: 'none',
  padding: '8px 10px',
  width: '100%',
  boxSizing: 'border-box',
  color: 'var(--text-primary)',
};

function Spinner() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" style={{ animation: 'dsSpin 0.8s linear infinite', flexShrink: 0 }}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="var(--border-default)" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="var(--brand-primary)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function SearchInput({
  state = 'empty',
  value = '',
  placeholder = 'Rechercher une adresse...',
  onChange,
  onClear,
  suggestions = [],
  onSelectSuggestion,
  className,
  style,
} = {}) {
  const showClear = state === 'filled';
  const showLoading = state === 'loading';
  const showSuggestions = state === 'typing' && suggestions.length > 0;

  return (
    <div className={className} style={{ position: 'relative', width: '100%', ...style }}>
      <style>{`@keyframes dsSpin { to { transform: rotate(360deg); } }`}</style>
      <div style={{ ...baseField, display: 'flex', alignItems: 'center', gap: 8 }}>
        <input
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange && onChange(e.target.value)}
          style={{
            all: 'unset',
            flex: 1,
            fontFamily: 'inherit',
            fontWeight: 'inherit',
            fontSize: 'inherit',
            letterSpacing: 'inherit',
            color: value ? 'var(--text-primary)' : 'var(--text-placeholder)',
          }}
        />
        {showLoading && <Spinner />}
        {showClear && !showLoading && (
          <button
            onClick={onClear}
            aria-label="Effacer"
            style={{ all: 'unset', cursor: 'pointer', width: 12, height: 12, flexShrink: 0 }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </div>
      {showSuggestions && (
        <div style={{ background: '#fff', boxShadow: 'inset 0 0 0 1px var(--border-default)', marginTop: 2 }}>
          {suggestions.map((s, i) => (
            <div
              key={i}
              onClick={() => onSelectSuggestion && onSelectSuggestion(s)}
              style={{
                padding: '8px 10px',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500,
                fontSize: 12,
                letterSpacing: '-0.03em',
                color: 'var(--text-primary)',
                cursor: 'pointer',
                borderBottom: i < suggestions.length - 1 ? '1px solid var(--border-default)' : 'none',
              }}
            >
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default SearchInput;
