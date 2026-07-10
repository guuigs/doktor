/* @ds-bundle: {"format":4,"namespace":"TrouveTonMDecinDesignSystem_d8f744","components":[{"name":"BackLink","sourcePath":"components/feedback/BackLink.jsx"},{"name":"ErrorOverlay","sourcePath":"components/feedback/ErrorOverlay.jsx"},{"name":"LoadingOverlay","sourcePath":"components/feedback/LoadingOverlay.jsx"},{"name":"ResultCounter","sourcePath":"components/feedback/ResultCounter.jsx"},{"name":"GeolocationButton","sourcePath":"components/forms/GeolocationButton.jsx"},{"name":"SearchInput","sourcePath":"components/forms/SearchInput.jsx"},{"name":"SpecialtyDropdown","sourcePath":"components/forms/SpecialtyDropdown.jsx"},{"name":"SpecialtyOption","sourcePath":"components/forms/SpecialtyOption.jsx"},{"name":"TransportButton","sourcePath":"components/forms/TransportButton.jsx"},{"name":"Cluster","sourcePath":"components/map/Cluster.jsx"},{"name":"Header","sourcePath":"components/map/Header.jsx"},{"name":"MedecinDot","sourcePath":"components/map/MedecinDot.jsx"},{"name":"MedecinPopupMulti","sourcePath":"components/map/MedecinPopupMulti.jsx"},{"name":"Phonenumber","sourcePath":"components/map/Phonenumber.jsx"},{"name":"TagMedecin","sourcePath":"components/map/TagMedecin.jsx"},{"name":"UserMarker","sourcePath":"components/map/UserMarker.jsx"},{"name":"FilterPanel","sourcePath":"components/search/FilterPanel.jsx"}],"sourceHashes":{"components/feedback/BackLink.jsx":"e829d851a4f0","components/feedback/ErrorOverlay.jsx":"70b3da444a32","components/feedback/LoadingOverlay.jsx":"608cd91087f2","components/feedback/ResultCounter.jsx":"c02f7b949876","components/forms/GeolocationButton.jsx":"14c1a53443e8","components/forms/SearchInput.jsx":"b0a07ac163c9","components/forms/SpecialtyDropdown.jsx":"e71b78042f69","components/forms/SpecialtyOption.jsx":"ac2c99449b17","components/forms/TransportButton.jsx":"9c749e40a440","components/map/Cluster.jsx":"34122bd75424","components/map/Header.jsx":"f5bc8b2f9c86","components/map/MedecinDot.jsx":"0b67df1f3089","components/map/MedecinPopupMulti.jsx":"0cbc26a15f8d","components/map/Phonenumber.jsx":"9aa4c2f1cac9","components/map/TagMedecin.jsx":"ecad5ec63cf2","components/map/UserMarker.jsx":"58b4b85b334f","components/search/FilterPanel.jsx":"abf26cb11910","ui_kits/app/CoverageScreen.jsx":"3990ea9c334a","ui_kits/app/SearchScreen.jsx":"2eadfa8b931a"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.TrouveTonMDecinDesignSystem_d8f744 = window.TrouveTonMDecinDesignSystem_d8f744 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/feedback/BackLink.jsx
try { (() => {
// Intentional addition — matches the Header's 14px SemiBold nav-link styling so
// it reads as part of the same navigation system.
function BackLink({
  label = 'Recherche',
  onClick,
  className,
  style
} = {}) {
  return /*#__PURE__*/React.createElement("button", {
    className: className,
    onClick: onClick,
    style: {
      all: 'unset',
      cursor: 'pointer',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 14,
      letterSpacing: '-0.03em',
      color: 'var(--text-primary)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19 12H5M12 19l-7-7 7-7",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })), label);
}
Object.assign(__ds_scope, { BackLink, __ds_default_components_feedback_BackLink_1gqkld9: BackLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/BackLink.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ErrorOverlay.jsx
try { (() => {
// Intentional addition — no error/negative state exists in the source file, and
// none of its colors are suited to one. Introduces --color-error (see tokens/colors.css),
// derived in oklch to match the lightness/chroma weight of the brand indigo rather
// than importing a generic framework red.
function ErrorOverlay({
  message = "Une erreur est survenue. Réessayez.",
  className,
  style
} = {}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      background: 'var(--surface-error-tint)',
      boxShadow: 'inset 0 0 0 1px var(--color-error)',
      padding: '10px 12px',
      width: 'fit-content',
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em',
      color: 'var(--text-error)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--color-error)",
    strokeWidth: "2",
    style: {
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v5M12 16h.01",
    strokeLinecap: "round"
  })), message);
}
Object.assign(__ds_scope, { ErrorOverlay, __ds_default_components_feedback_ErrorOverlay_azopru: ErrorOverlay });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ErrorOverlay.jsx", error: String((e && e.message) || e) }); }

// components/feedback/LoadingOverlay.jsx
try { (() => {
// Intentional addition — no loading state exists in the source file at all,
// but the product brief describes real async work (isochrone calc, CNAM coverage
// scan) that needs one. Built from existing tokens only: white card, indigo spinner.
function LoadingOverlay({
  label = 'Chargement de la carte...',
  className,
  style
} = {}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: '#fff',
      boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
      padding: '12px 16px',
      width: 'fit-content',
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em',
      color: 'var(--text-primary)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes dsSpin2 { to { transform: rotate(360deg); } }`), /*#__PURE__*/React.createElement("svg", {
    width: "16",
    height: "16",
    viewBox: "0 0 24 24",
    style: {
      animation: 'dsSpin2 0.8s linear infinite',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    fill: "none",
    stroke: "var(--border-default)",
    strokeWidth: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 12a9 9 0 0 0-9-9",
    fill: "none",
    stroke: "var(--brand-primary)",
    strokeWidth: "3",
    strokeLinecap: "round"
  })), label);
}
Object.assign(__ds_scope, { LoadingOverlay, __ds_default_components_feedback_LoadingOverlay_1i02cxa: LoadingOverlay });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/LoadingOverlay.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ResultCounter.jsx
try { (() => {
// Intentional addition — reuses the exact chip styling already established by
// Phonenumber (white fill, 0.5px inset gray border) for a second real need:
// surfacing result/stat counts on both the search and coverage screens.
function ResultCounter({
  label = '12 médecins dans la zone',
  className,
  style
} = {}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      background: '#fff',
      boxShadow: 'inset 0 0 0 0.5px var(--border-default)',
      padding: '4px 8px',
      width: 'fit-content',
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 11,
      letterSpacing: '-0.03em',
      color: 'var(--text-primary)',
      ...style
    }
  }, label);
}
Object.assign(__ds_scope, { ResultCounter, __ds_default_components_feedback_ResultCounter_v8t2ul: ResultCounter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ResultCounter.jsx", error: String((e && e.message) || e) }); }

// components/forms/GeolocationButton.jsx
try { (() => {
// Intentional addition — source shows "me géolocaliser" as plain black text with no
// icon and no visible affordance that it's clickable. Button-ized with a simple
// crosshair/locate glyph (no icon set exists in the source; this is the flagged
// Lucide-style substitute noted in readme.md's Iconography section).
function GeolocationButton({
  label = 'me géolocaliser',
  onClick,
  className,
  style
} = {}) {
  return /*#__PURE__*/React.createElement("button", {
    className: className,
    onClick: onClick,
    style: {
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
      ...style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 2v3M12 19v3M2 12h3M19 12h3",
    strokeLinecap: "round"
  })), label);
}
Object.assign(__ds_scope, { GeolocationButton, __ds_default_components_forms_GeolocationButton_174f5xc: GeolocationButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/GeolocationButton.jsx", error: String((e && e.message) || e) }); }

// components/forms/SearchInput.jsx
try { (() => {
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
  color: 'var(--text-primary)'
};
function Spinner() {
  return /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    style: {
      animation: 'dsSpin 0.8s linear infinite',
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9",
    fill: "none",
    stroke: "var(--border-default)",
    strokeWidth: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 12a9 9 0 0 0-9-9",
    fill: "none",
    stroke: "var(--brand-primary)",
    strokeWidth: "3",
    strokeLinecap: "round"
  }));
}
function SearchInput({
  state = 'empty',
  value = '',
  placeholder = 'Rechercher une adresse...',
  onChange,
  onClear,
  suggestions = [],
  onSelectSuggestion,
  className,
  style
} = {}) {
  const showClear = state === 'filled';
  const showLoading = state === 'loading';
  const showSuggestions = state === 'typing' && suggestions.length > 0;
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      position: 'relative',
      width: '100%',
      ...style
    }
  }, /*#__PURE__*/React.createElement("style", null, `@keyframes dsSpin { to { transform: rotate(360deg); } }`), /*#__PURE__*/React.createElement("div", {
    style: {
      ...baseField,
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: value,
    placeholder: placeholder,
    onChange: e => onChange && onChange(e.target.value),
    style: {
      all: 'unset',
      flex: 1,
      fontFamily: 'inherit',
      fontWeight: 'inherit',
      fontSize: 'inherit',
      letterSpacing: 'inherit',
      color: value ? 'var(--text-primary)' : 'var(--text-placeholder)'
    }
  }), showLoading && /*#__PURE__*/React.createElement(Spinner, null), showClear && !showLoading && /*#__PURE__*/React.createElement("button", {
    onClick: onClear,
    "aria-label": "Effacer",
    style: {
      all: 'unset',
      cursor: 'pointer',
      width: 12,
      height: 12,
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--text-secondary)",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 6l12 12M18 6L6 18"
  })))), showSuggestions && /*#__PURE__*/React.createElement("div", {
    style: {
      background: '#fff',
      boxShadow: 'inset 0 0 0 1px var(--border-default)',
      marginTop: 2
    }
  }, suggestions.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    onClick: () => onSelectSuggestion && onSelectSuggestion(s),
    style: {
      padding: '8px 10px',
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em',
      color: 'var(--text-primary)',
      cursor: 'pointer',
      borderBottom: i < suggestions.length - 1 ? '1px solid var(--border-default)' : 'none'
    }
  }, s))));
}
Object.assign(__ds_scope, { SearchInput, __ds_default_components_forms_SearchInput_13vfxyu: SearchInput });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SearchInput.jsx", error: String((e && e.message) || e) }); }

// components/forms/SpecialtyOption.jsx
try { (() => {
function SpecialtyOption({
  label = 'cardiologue',
  selected = false,
  onClick,
  className,
  style
} = {}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    onClick: onClick,
    style: {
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
      ...style
    }
  }, label);
}
Object.assign(__ds_scope, { SpecialtyOption, __ds_default_components_forms_SpecialtyOption_5nx4qf: SpecialtyOption });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SpecialtyOption.jsx", error: String((e && e.message) || e) }); }

// components/forms/SpecialtyDropdown.jsx
try { (() => {
// Intentional addition — the source's FilterPanel picks specialties via an inline
// checkbox grid (13 shown, 39 in the real product). A searchable dropdown is the
// more scalable pattern for 39 items across categories; built as an ALTERNATE
// component using the same tokens, not a replacement — keep FilterPanel's checkbox
// grid as the sourced default and reach for this only if a screen needs it.
function SpecialtyDropdown({
  open = false,
  selected = null,
  categories = [{
    label: 'MÉDECINE GÉNÉRALE',
    options: ['médecin généraliste']
  }, {
    label: 'SPÉCIALITÉS',
    options: ['cardiologue', 'dermatologue', 'gynécologue', 'ophtalmologue', 'ORL', 'pédiatre']
  }],
  searchValue = '',
  onSearchChange,
  onSelect,
  onToggle,
  className,
  style
} = {}) {
  const filtered = categories.map(c => ({
    ...c,
    options: c.options.filter(o => o.toLowerCase().includes(searchValue.toLowerCase()))
  })).filter(c => c.options.length > 0);
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 280,
      fontFamily: 'var(--font-sans)',
      position: 'relative',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: onToggle,
    style: {
      background: 'var(--surface-muted)',
      padding: '8px 10px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      cursor: 'pointer',
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em',
      color: selected ? 'var(--text-primary)' : 'var(--text-placeholder)'
    }
  }, /*#__PURE__*/React.createElement("span", null, selected ?? 'Toutes spécialités'), /*#__PURE__*/React.createElement("svg", {
    width: "10",
    height: "10",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--text-secondary)",
    strokeWidth: "2",
    style: {
      transform: open ? 'rotate(180deg)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9l6 6 6-6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), open && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '100%',
      left: 0,
      right: 0,
      background: '#fff',
      boxShadow: 'inset 0 0 0 1px var(--border-default), 0 8px 24px rgba(0,0,0,0.08)',
      zIndex: 5,
      maxHeight: 260,
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 8
    }
  }, /*#__PURE__*/React.createElement("input", {
    value: searchValue,
    onChange: e => onSearchChange && onSearchChange(e.target.value),
    placeholder: "Rechercher...",
    style: {
      all: 'unset',
      width: '100%',
      boxSizing: 'border-box',
      background: 'var(--surface-muted)',
      padding: '6px 8px',
      fontFamily: 'inherit',
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em'
    }
  })), /*#__PURE__*/React.createElement(__ds_scope.SpecialtyOption, {
    label: "Toutes sp\xE9cialit\xE9s",
    selected: selected === null,
    onClick: () => onSelect && onSelect(null)
  }), filtered.length === 0 ? /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '10px',
      fontSize: 10,
      color: 'var(--text-secondary)'
    }
  }, "Aucune sp\xE9cialit\xE9 trouv\xE9e") : filtered.map(cat => /*#__PURE__*/React.createElement("div", {
    key: cat.label
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '8px 10px 4px',
      fontSize: 8,
      fontWeight: 600,
      letterSpacing: '-0.03em',
      color: 'var(--text-secondary)'
    }
  }, cat.label), cat.options.map(o => /*#__PURE__*/React.createElement(__ds_scope.SpecialtyOption, {
    key: o,
    label: o,
    selected: selected === o,
    onClick: () => onSelect && onSelect(o)
  }))))));
}
Object.assign(__ds_scope, { SpecialtyDropdown, __ds_default_components_forms_SpecialtyDropdown_hqlo23: SpecialtyDropdown });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/SpecialtyDropdown.jsx", error: String((e && e.message) || e) }); }

// components/forms/TransportButton.jsx
try { (() => {
// Intentional addition — the source only shows the transport toggle as plain text
// (gray = default, indigo = active) with no visible hit-target. This promotes that
// pattern into a real, clickable button using the exact same colors/type.
function TransportButton({
  label = 'Voiture',
  active = false,
  onClick,
  className,
  style
} = {}) {
  return /*#__PURE__*/React.createElement("button", {
    className: className,
    onClick: onClick,
    style: {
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
      ...style
    }
  }, label);
}
Object.assign(__ds_scope, { TransportButton, __ds_default_components_forms_TransportButton_rltpix: TransportButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TransportButton.jsx", error: String((e && e.message) || e) }); }

// components/map/Cluster.jsx
try { (() => {
// figma node: 11:53 cluster
// Intentional extension: the source defines exactly one 30×30 cluster size with a
// plain "+" glyph and no count. `size` (small/medium/large, matching the product's
// <10 / 10-99 / 100+ groupings) and an optional `count` label are additions —
// scaling stays proportional to the sourced 30px/16px/2px ratios.
const SIZES = {
  small: 30,
  medium: 38,
  large: 48
};
function Cluster(_p = {}) {
  const props = _p;
  const size = SIZES[props.size] ?? 30;
  const glyphSize = Math.round(16 / 30 * size);
  const bar = Math.max(2, Math.round(2 / 30 * size));
  const pad = Math.round(7 / 30 * size);
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: size,
      height: size,
      backgroundColor: "rgb(209,206,255)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: `${pad}px`,
      alignItems: "flex-start",
      justifyContent: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, props.count ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-sans, Geist, sans-serif)",
      fontWeight: 600,
      fontSize: Math.max(10, Math.round(size * 0.32)),
      letterSpacing: "-0.03em",
      color: "rgb(255,255,255)",
      lineHeight: 1
    }
  }, props.count) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: glyphSize,
      overflow: "hidden",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: glyphSize / 2 - bar / 2,
      top: 0,
      width: bar,
      height: glyphSize,
      backgroundColor: "rgb(255,255,255)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: glyphSize / 2 - bar / 2,
      top: glyphSize / 2 - bar / 2,
      width: bar,
      height: glyphSize,
      backgroundColor: "rgb(255,255,255)",
      transform: "rotate(90deg)",
      transformOrigin: "center"
    }
  })));
}
Object.assign(__ds_scope, { Cluster, __ds_default_components_map_Cluster_1egk3hl: Cluster });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/map/Cluster.jsx", error: String((e && e.message) || e) }); }

// components/map/Header.jsx
try { (() => {
// figma node: 17:23 Header
function Header(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 1512,
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "0 0 0 1px rgb(217,217,217)",
      display: "flex",
      flexDirection: "row",
      padding: "20px 20px 20px 20px",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      color: "rgb(0,0,0)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 87,
    viewBox: "0 0 87 25",
    fill: "none",
    style: {
      position: "relative",
      width: 87,
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 31.993 10 L 31.993 2.836 L 29.411 2.836 L 29.411 1.48 L 36.116 1.48 L 36.116 2.836 L 33.547 2.836 L 33.547 10 L 31.993 10 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 36.189 10 L 36.189 3.592 L 37.623 3.592 L 37.683 5.368 L 37.551 5.344 C 37.647 4.728 37.826 4.284 38.089 4.012 C 38.36 3.732 38.726 3.592 39.189 3.592 L 39.774 3.592 L 39.774 4.912 L 39.177 4.912 C 38.85 4.912 38.579 4.96 38.364 5.056 C 38.149 5.152 37.986 5.304 37.874 5.512 C 37.77 5.712 37.719 5.976 37.719 6.304 L 37.719 10 L 36.189 10 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 43.015 10.144 C 42.385 10.144 41.832 10.008 41.353 9.736 C 40.883 9.456 40.517 9.064 40.254 8.56 C 39.999 8.056 39.872 7.468 39.872 6.796 C 39.872 6.116 39.999 5.528 40.254 5.032 C 40.517 4.528 40.883 4.14 41.353 3.868 C 41.832 3.588 42.385 3.448 43.015 3.448 C 43.644 3.448 44.194 3.588 44.664 3.868 C 45.134 4.14 45.497 4.528 45.752 5.032 C 46.014 5.528 46.146 6.116 46.146 6.796 C 46.146 7.468 46.014 8.056 45.752 8.56 C 45.497 9.064 45.134 9.456 44.664 9.736 C 44.194 10.008 43.644 10.144 43.015 10.144 Z M 43.015 8.896 C 43.509 8.896 43.887 8.712 44.15 8.344 C 44.421 7.976 44.556 7.46 44.556 6.796 C 44.556 6.14 44.421 5.628 44.15 5.26 C 43.887 4.884 43.509 4.696 43.015 4.696 C 42.521 4.696 42.138 4.884 41.867 5.26 C 41.596 5.628 41.461 6.14 41.461 6.796 C 41.461 7.46 41.596 7.976 41.867 8.344 C 42.138 8.712 42.521 8.896 43.015 8.896 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 49.071 10.144 C 48.426 10.144 47.912 9.932 47.53 9.508 C 47.155 9.076 46.968 8.48 46.968 7.72 L 46.968 3.592 L 48.498 3.592 L 48.498 7.336 C 48.498 7.872 48.585 8.268 48.761 8.524 C 48.944 8.772 49.219 8.896 49.585 8.896 C 49.999 8.896 50.318 8.76 50.541 8.488 C 50.772 8.208 50.888 7.804 50.888 7.276 L 50.888 3.592 L 52.418 3.592 L 52.418 10 L 51.019 10 L 50.983 8.236 L 51.175 8.296 C 51.079 8.904 50.852 9.364 50.493 9.676 C 50.135 9.988 49.661 10.144 49.071 10.144 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 55.252 10 L 52.921 3.592 L 54.535 3.592 L 56.16 8.452 L 57.786 3.592 L 59.399 3.592 L 57.068 10 L 55.252 10 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 62.55 10.144 C 61.913 10.144 61.359 10.008 60.889 9.736 C 60.419 9.456 60.056 9.064 59.801 8.56 C 59.546 8.056 59.419 7.468 59.419 6.796 C 59.419 6.124 59.546 5.54 59.801 5.044 C 60.056 4.54 60.415 4.148 60.877 3.868 C 61.347 3.588 61.893 3.448 62.514 3.448 C 63.12 3.448 63.65 3.584 64.104 3.856 C 64.566 4.128 64.92 4.52 65.167 5.032 C 65.414 5.544 65.538 6.16 65.538 6.88 L 65.538 7.228 L 61.008 7.228 C 61.04 7.788 61.192 8.212 61.462 8.5 C 61.741 8.78 62.108 8.92 62.562 8.92 C 62.905 8.92 63.187 8.844 63.411 8.692 C 63.642 8.532 63.801 8.312 63.889 8.032 L 65.454 8.128 C 65.279 8.752 64.932 9.244 64.414 9.604 C 63.905 9.964 63.283 10.144 62.55 10.144 Z M 61.008 6.196 L 63.96 6.196 C 63.928 5.676 63.781 5.292 63.518 5.044 C 63.255 4.788 62.921 4.66 62.514 4.66 C 62.108 4.66 61.769 4.792 61.498 5.056 C 61.235 5.32 61.072 5.7 61.008 6.196 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 71.515 10 C 70.878 10 70.408 9.852 70.105 9.556 C 69.81 9.26 69.663 8.796 69.663 8.164 L 69.663 2.092 L 71.193 2.092 L 71.193 8.02 C 71.193 8.316 71.256 8.524 71.384 8.644 C 71.511 8.756 71.71 8.812 71.981 8.812 L 72.878 8.812 L 72.878 10 L 71.515 10 Z M 68.659 4.78 L 68.659 3.592 L 72.878 3.592 L 72.878 4.78 L 68.659 4.78 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 76.309 10.144 C 75.679 10.144 75.126 10.008 74.648 9.736 C 74.177 9.456 73.811 9.064 73.548 8.56 C 73.293 8.056 73.166 7.468 73.166 6.796 C 73.166 6.116 73.293 5.528 73.548 5.032 C 73.811 4.528 74.177 4.14 74.648 3.868 C 75.126 3.588 75.679 3.448 76.309 3.448 C 76.938 3.448 77.488 3.588 77.958 3.868 C 78.428 4.14 78.791 4.528 79.046 5.032 C 79.309 5.528 79.44 6.116 79.44 6.796 C 79.44 7.468 79.309 8.056 79.046 8.56 C 78.791 9.064 78.428 9.456 77.958 9.736 C 77.488 10.008 76.938 10.144 76.309 10.144 Z M 76.309 8.896 C 76.803 8.896 77.181 8.712 77.444 8.344 C 77.715 7.976 77.85 7.46 77.85 6.796 C 77.85 6.14 77.715 5.628 77.444 5.26 C 77.181 4.884 76.803 4.696 76.309 4.696 C 75.815 4.696 75.432 4.884 75.161 5.26 C 74.891 5.628 74.755 6.14 74.755 6.796 C 74.755 7.46 74.891 7.976 75.161 8.344 C 75.432 8.712 75.815 8.896 76.309 8.896 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 80.262 10 L 80.262 3.592 L 81.648 3.592 L 81.708 5.392 L 81.529 5.32 C 81.592 4.872 81.724 4.512 81.923 4.24 C 82.122 3.968 82.365 3.768 82.652 3.64 C 82.939 3.512 83.254 3.448 83.596 3.448 C 84.066 3.448 84.461 3.552 84.779 3.76 C 85.106 3.968 85.353 4.256 85.52 4.624 C 85.688 4.984 85.771 5.404 85.771 5.884 L 85.771 10 L 84.242 10 L 84.242 6.376 C 84.242 6.016 84.206 5.712 84.134 5.464 C 84.062 5.216 83.943 5.028 83.776 4.9 C 83.616 4.764 83.401 4.696 83.13 4.696 C 82.724 4.696 82.397 4.84 82.15 5.128 C 81.911 5.416 81.792 5.832 81.792 6.376 L 81.792 10 L 80.262 10 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 30.475 24.001 L 30.475 13.351 L 33.089 13.351 L 36.018 21.601 L 38.946 13.351 L 41.56 13.351 L 41.56 24.001 L 39.618 24.001 L 39.618 16.651 L 36.944 23.986 L 35.091 23.986 L 32.417 16.651 L 32.417 24.001 L 30.475 24.001 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 46.663 24.181 C 45.866 24.181 45.174 24.011 44.586 23.671 C 43.999 23.321 43.545 22.831 43.227 22.201 C 42.908 21.571 42.749 20.836 42.749 19.996 C 42.749 19.156 42.908 18.426 43.227 17.806 C 43.545 17.176 43.994 16.686 44.571 16.336 C 45.159 15.986 45.841 15.811 46.618 15.811 C 47.375 15.811 48.037 15.981 48.605 16.321 C 49.182 16.661 49.626 17.151 49.934 17.791 C 50.243 18.431 50.398 19.201 50.398 20.101 L 50.398 20.536 L 44.736 20.536 C 44.775 21.236 44.965 21.766 45.303 22.126 C 45.652 22.476 46.11 22.651 46.678 22.651 C 47.106 22.651 47.46 22.556 47.738 22.366 C 48.027 22.166 48.226 21.891 48.336 21.541 L 50.293 21.661 C 50.074 22.441 49.641 23.056 48.993 23.506 C 48.356 23.956 47.579 24.181 46.663 24.181 Z M 44.736 19.246 L 48.426 19.246 C 48.386 18.596 48.201 18.116 47.873 17.806 C 47.544 17.486 47.126 17.326 46.618 17.326 C 46.11 17.326 45.687 17.491 45.348 17.821 C 45.019 18.151 44.815 18.626 44.736 19.246 Z M 45.811 15.121 L 46.723 13.021 L 48.65 13.021 L 47.305 15.121 L 45.811 15.121 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 54.283 24.181 C 53.605 24.181 53.018 24.011 52.52 23.671 C 52.032 23.331 51.653 22.846 51.384 22.216 C 51.115 21.586 50.981 20.846 50.981 19.996 C 50.981 19.146 51.115 18.406 51.384 17.776 C 51.653 17.146 52.037 16.661 52.535 16.321 C 53.033 15.981 53.615 15.811 54.283 15.811 C 54.84 15.811 55.328 15.926 55.747 16.156 C 56.175 16.386 56.498 16.711 56.718 17.131 L 56.718 13.351 L 58.63 13.351 L 58.63 24.001 L 56.807 24.001 L 56.762 22.816 C 56.543 23.246 56.215 23.581 55.776 23.821 C 55.338 24.061 54.84 24.181 54.283 24.181 Z M 54.865 22.621 C 55.264 22.621 55.597 22.521 55.866 22.321 C 56.145 22.121 56.354 21.826 56.493 21.436 C 56.643 21.036 56.718 20.556 56.718 19.996 C 56.718 19.426 56.643 18.946 56.493 18.556 C 56.354 18.166 56.145 17.871 55.866 17.671 C 55.597 17.471 55.264 17.371 54.865 17.371 C 54.287 17.371 53.824 17.606 53.476 18.076 C 53.137 18.536 52.968 19.176 52.968 19.996 C 52.968 20.796 53.137 21.436 53.476 21.916 C 53.824 22.386 54.287 22.621 54.865 22.621 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 63.58 24.181 C 62.783 24.181 62.091 24.011 61.503 23.671 C 60.915 23.321 60.462 22.831 60.144 22.201 C 59.825 21.571 59.665 20.836 59.665 19.996 C 59.665 19.156 59.825 18.426 60.144 17.806 C 60.462 17.176 60.91 16.686 61.488 16.336 C 62.076 15.986 62.758 15.811 63.535 15.811 C 64.292 15.811 64.954 15.981 65.522 16.321 C 66.099 16.661 66.542 17.151 66.851 17.791 C 67.16 18.431 67.314 19.201 67.314 20.101 L 67.314 20.536 L 61.652 20.536 C 61.692 21.236 61.881 21.766 62.22 22.126 C 62.569 22.476 63.027 22.651 63.594 22.651 C 64.023 22.651 64.376 22.556 64.655 22.366 C 64.944 22.166 65.143 21.891 65.253 21.541 L 67.21 21.661 C 66.991 22.441 66.557 23.056 65.91 23.506 C 65.273 23.956 64.496 24.181 63.58 24.181 Z M 61.652 19.246 L 65.342 19.246 C 65.302 18.596 65.118 18.116 64.79 17.806 C 64.461 17.486 64.043 17.326 63.535 17.326 C 63.027 17.326 62.603 17.491 62.265 17.821 C 61.936 18.151 61.732 18.626 61.652 19.246 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 71.827 24.181 C 71.03 24.181 70.338 24.011 69.75 23.671 C 69.163 23.321 68.704 22.831 68.376 22.201 C 68.057 21.571 67.898 20.836 67.898 19.996 C 67.898 19.156 68.057 18.426 68.376 17.806 C 68.704 17.176 69.163 16.686 69.75 16.336 C 70.338 15.986 71.03 15.811 71.827 15.811 C 72.504 15.811 73.106 15.931 73.634 16.171 C 74.162 16.411 74.59 16.756 74.919 17.206 C 75.258 17.646 75.467 18.186 75.547 18.826 L 73.575 18.931 C 73.495 18.421 73.296 18.036 72.977 17.776 C 72.668 17.506 72.285 17.371 71.827 17.371 C 71.209 17.371 70.731 17.606 70.393 18.076 C 70.054 18.536 69.885 19.176 69.885 19.996 C 69.885 20.826 70.054 21.471 70.393 21.931 C 70.731 22.391 71.209 22.621 71.827 22.621 C 72.295 22.621 72.683 22.486 72.992 22.216 C 73.311 21.946 73.505 21.526 73.575 20.956 L 75.547 21.046 C 75.467 21.686 75.263 22.241 74.934 22.711 C 74.605 23.181 74.177 23.546 73.649 23.806 C 73.121 24.056 72.514 24.181 71.827 24.181 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 76.433 24.001 L 76.433 15.991 L 78.345 15.991 L 78.345 24.001 L 76.433 24.001 Z M 76.403 14.926 L 76.403 13.216 L 78.39 13.216 L 78.39 14.926 L 76.403 14.926 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 80.113 24.001 L 80.113 15.991 L 81.846 15.991 L 81.921 18.241 L 81.697 18.151 C 81.776 17.591 81.941 17.141 82.19 16.801 C 82.439 16.461 82.742 16.211 83.101 16.051 C 83.459 15.891 83.853 15.811 84.281 15.811 C 84.869 15.811 85.362 15.941 85.76 16.201 C 86.168 16.461 86.477 16.821 86.686 17.281 C 86.895 17.731 87 18.256 87 18.856 L 87 24.001 L 85.088 24.001 L 85.088 19.471 C 85.088 19.021 85.043 18.641 84.953 18.331 C 84.864 18.021 84.714 17.786 84.505 17.626 C 84.306 17.456 84.037 17.371 83.698 17.371 C 83.191 17.371 82.782 17.551 82.473 17.911 C 82.175 18.271 82.025 18.791 82.025 19.471 L 82.025 24.001 L 80.113 24.001 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M 15.934 0 L 19.42 5.5 L 23.404 7 L 23.902 14.501 L 19.42 21.501 L 12.448 25 L 2.987 22.501 L 0 18.501 L 3.485 14.501 L 0 10 L 4.979 4 L 7.967 6.5 L 8.962 0 L 15.934 0 Z M 17.329 8 C 16.229 8 15.337 8.896 15.337 10 C 15.337 11.105 17.329 15.001 17.329 15.001 C 17.329 15.001 19.321 11.105 19.321 10 C 19.321 8.896 18.429 8 17.329 8 Z",
    fill: "currentColor",
    fillRule: "evenodd"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 24,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, props.text1 ?? "Trouver un médecin"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 600,
      fontSize: 14,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, props.text2 ?? "Carte de chaleur des médecins de France")));
}
Object.assign(__ds_scope, { Header, __ds_default_components_map_Header_1x6td4g: Header });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/map/Header.jsx", error: String((e && e.message) || e) }); }

// components/map/Phonenumber.jsx
try { (() => {
// figma node: 11:126 phonenumber
function Phonenumber(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      height: 20,
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "inset 0 0 0 0.500px rgb(217,217,217)",
      display: "flex",
      flexDirection: "row",
      gap: 4,
      padding: "2px 4px 2px 4px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      color: "rgb(0,0,0)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 10,
      height: 13,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 7.313,
    height: 11.250,
    viewBox: "0 0 7.313 11.250",
    fill: "none",
    style: {
      position: "absolute",
      left: 1.094,
      top: 0.875,
      width: 7.313,
      height: 11.25
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0.412 0.412 L 0.114 0.114 L 0.114 0.114 L 0.412 0.412 Z M 0.412 10.838 L 0.114 11.136 L 0.114 11.136 L 0.412 10.838 Z M 6.901 10.838 L 7.199 11.136 L 7.199 11.136 L 6.901 10.838 Z M 6.901 0.412 L 7.199 0.114 L 7.199 0.114 L 6.901 0.412 Z M 4.5 0 L 4.5 -0.422 L 2.813 -0.422 L 2.813 0 L 2.813 0.422 L 4.5 0.422 L 4.5 0 Z M 2.813 0 L 2.813 -0.422 C 2.162 -0.422 1.631 -0.423 1.213 -0.367 C 0.784 -0.309 0.411 -0.184 0.114 0.114 L 0.412 0.412 L 0.71 0.71 C 0.825 0.596 0.99 0.515 1.326 0.47 C 1.674 0.423 2.138 0.422 2.813 0.422 L 2.813 0 Z M 0.412 0.412 L 0.114 0.114 C -0.184 0.411 -0.309 0.784 -0.367 1.213 C -0.423 1.631 -0.422 2.162 -0.422 2.813 L 0 2.813 L 0.422 2.813 C 0.422 2.138 0.423 1.674 0.47 1.326 C 0.515 0.99 0.596 0.825 0.71 0.71 L 0.412 0.412 Z M 0 2.813 L -0.422 2.813 L -0.422 8.438 L 0 8.438 L 0.422 8.438 L 0.422 2.813 L 0 2.813 Z M 0 8.438 L -0.422 8.438 C -0.422 9.088 -0.423 9.619 -0.367 10.037 C -0.309 10.466 -0.184 10.839 0.114 11.136 L 0.412 10.838 L 0.71 10.54 C 0.596 10.425 0.515 10.26 0.47 9.924 C 0.423 9.576 0.422 9.112 0.422 8.438 L 0 8.438 Z M 0.412 10.838 L 0.114 11.136 C 0.411 11.434 0.784 11.559 1.213 11.617 C 1.631 11.673 2.162 11.672 2.813 11.672 L 2.813 11.25 L 2.813 10.828 C 2.138 10.828 1.674 10.827 1.326 10.78 C 0.99 10.735 0.825 10.654 0.71 10.54 L 0.412 10.838 Z M 2.813 11.25 L 2.813 11.672 L 4.5 11.672 L 4.5 11.25 L 4.5 10.828 L 2.813 10.828 L 2.813 11.25 Z M 4.5 11.25 L 4.5 11.672 C 5.151 11.672 5.682 11.673 6.099 11.617 C 6.529 11.559 6.902 11.434 7.199 11.136 L 6.901 10.838 L 6.602 10.54 C 6.488 10.654 6.323 10.735 5.987 10.78 C 5.639 10.827 5.175 10.828 4.5 10.828 L 4.5 11.25 Z M 6.901 10.838 L 7.199 11.136 C 7.496 10.839 7.621 10.466 7.679 10.037 C 7.735 9.619 7.734 9.088 7.734 8.438 L 7.313 8.438 L 6.891 8.438 C 6.891 9.112 6.89 9.576 6.843 9.924 C 6.798 10.26 6.717 10.425 6.602 10.54 L 6.901 10.838 Z M 7.313 8.438 L 7.734 8.438 L 7.734 2.813 L 7.313 2.813 L 6.891 2.813 L 6.891 8.438 L 7.313 8.438 Z M 7.313 2.813 L 7.734 2.813 C 7.734 2.162 7.735 1.631 7.679 1.213 C 7.621 0.784 7.496 0.411 7.199 0.114 L 6.901 0.412 L 6.602 0.71 C 6.717 0.825 6.798 0.99 6.843 1.326 C 6.89 1.674 6.891 2.138 6.891 2.813 L 7.313 2.813 Z M 6.901 0.412 L 7.199 0.114 C 6.902 -0.184 6.529 -0.309 6.099 -0.367 C 5.682 -0.423 5.151 -0.422 4.5 -0.422 L 4.5 0 L 4.5 0.422 C 5.175 0.422 5.639 0.423 5.987 0.47 C 6.323 0.515 6.488 0.596 6.602 0.71 L 6.901 0.412 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 2.250,
    height: 0.563,
    viewBox: "0 0 2.250 0.563",
    fill: "none",
    style: {
      position: "absolute",
      left: 3.625,
      top: 0.875,
      width: 2.25,
      height: 0.563
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 2.25 0 L 2.627 0.189 C 2.693 0.058 2.686 -0.097 2.609 -0.222 C 2.532 -0.346 2.396 -0.422 2.25 -0.422 L 2.25 0 Z M 0 0 L 0 -0.422 C -0.146 -0.422 -0.282 -0.346 -0.359 -0.222 C -0.436 -0.097 -0.443 0.058 -0.377 0.189 L 0 0 Z M 0.281 0.563 L -0.096 0.751 C -0.025 0.894 0.121 0.984 0.281 0.984 L 0.281 0.563 Z M 1.969 0.563 L 1.969 0.984 C 2.129 0.984 2.275 0.894 2.346 0.751 L 1.969 0.563 Z M 2.25 0 L 2.25 -0.422 L 0 -0.422 L 0 0 L 0 0.422 L 2.25 0.422 L 2.25 0 Z M 0 0 L -0.377 0.189 L -0.096 0.751 L 0.281 0.563 L 0.659 0.374 L 0.377 -0.189 L 0 0 Z M 0.281 0.563 L 0.281 0.984 L 1.969 0.984 L 1.969 0.563 L 1.969 0.141 L 0.281 0.141 L 0.281 0.563 Z M 1.969 0.563 L 2.346 0.751 L 2.627 0.189 L 2.25 0 L 1.873 -0.189 L 1.591 0.374 L 1.969 0.563 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 11,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text1 ?? "01.02.03.04.05"));
}
Object.assign(__ds_scope, { Phonenumber, __ds_default_components_map_Phonenumber_wnlk3u: Phonenumber });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/map/Phonenumber.jsx", error: String((e && e.message) || e) }); }

// components/map/TagMedecin.jsx
try { (() => {
// figma node: 11:76 tag-medecin
function TagMedecin(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: "fit-content",
      backgroundColor: "rgb(209,206,255)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "3px 5px 3px 5px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(53,44,184)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text1 ?? "médecin généraliste"));
}
Object.assign(__ds_scope, { TagMedecin, __ds_default_components_map_TagMedecin_fl6mpk: TagMedecin });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/map/TagMedecin.jsx", error: String((e && e.message) || e) }); }

// components/map/MedecinDot.jsx
try { (() => {
// figma node: 11:54 medecin-dot (2 variants)
const __venc = v => String(v).replace(/[%|=]/g, encodeURIComponent);
const __vkey = p => "type=" + __venc(p.type);
function MedecinDot(_p = {}) {
  const props = {
    ..._p,
    type: _p.type ?? "developped"
  };
  const __body0 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 20,
      height: 20,
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,0.707,-0.707,0.707,10,-4.142)",
      transformOrigin: "0 0",
      width: 20,
      height: 20,
      backgroundColor: "rgb(53,44,184)"
    }
  }));
  const __body1 = () => /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 189,
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      position: "relative",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 149.284,
      display: "flex",
      flexDirection: "column",
      gap: -5,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      minHeight: 120,
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "inset 0 0 0 0.500px rgb(209,206,255)",
      display: "flex",
      flexDirection: "column",
      gap: 6,
      padding: "10px 10px 10px 10px",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0,
      whiteSpace: "nowrap"
    }
  }, props.text1 ?? "John Doe"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 11,
      height: 11,
      borderRadius: 1,
      backgroundColor: "rgb(255,255,255)",
      display: "flex",
      flexDirection: "row",
      gap: 3.6666667461395264,
      padding: "3.300px 3.300px 3.300px 3.300px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 5,
    viewBox: "0 0 5 5",
    fill: "none",
    style: {
      position: "relative",
      width: 5,
      flexShrink: 0,
      alignSelf: "stretch",
      color: "rgb(209,206,255)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 5.265 0.265 C 5.412 0.119 5.412 -0.119 5.265 -0.265 C 5.119 -0.412 4.881 -0.412 4.735 -0.265 L 5 0 L 5.265 0.265 Z M -0.265 4.735 C -0.411 4.881 -0.411 5.118 -0.265 5.265 C -0.118 5.411 0.119 5.411 0.266 5.265 L 0 5 L -0.265 4.735 Z M 4.735 5.265 C 4.881 5.412 5.118 5.412 5.265 5.265 C 5.411 5.119 5.411 4.881 5.265 4.735 L 5 5 L 4.735 5.265 Z M 0.265 -0.265 C 0.119 -0.411 -0.119 -0.411 -0.265 -0.265 C -0.412 -0.118 -0.412 0.119 -0.265 0.266 L 0 0 L 0.265 -0.265 Z M 5 0 L 4.735 -0.265 L -0.265 4.735 L 0 5 L 0.266 5.265 L 5.265 0.265 L 5 0 Z M 5 5 L 5.265 4.735 L 0.265 -0.265 L 0 0 L -0.265 0.266 L 4.735 5.265 L 5 5 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })))), /*#__PURE__*/React.createElement(__ds_scope.TagMedecin, {
    style: {
      position: "relative",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 20,
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "inset 0 0 0 0.500px rgb(217,217,217)",
      display: "flex",
      flexDirection: "row",
      gap: 4,
      padding: "2px 4px 2px 4px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 10,
      height: 13,
      overflow: "hidden",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: 7.313,
    height: 11.250,
    viewBox: "0 0 7.313 11.250",
    fill: "none",
    style: {
      position: "absolute",
      left: 1.094,
      top: 0.875,
      width: 7.313,
      height: 11.25,
      color: "rgb(0,0,0)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0.412 0.412 L 0.114 0.114 L 0.114 0.114 L 0.412 0.412 Z M 0.412 10.838 L 0.114 11.136 L 0.114 11.136 L 0.412 10.838 Z M 6.901 10.838 L 7.199 11.136 L 7.199 11.136 L 6.901 10.838 Z M 6.901 0.412 L 7.199 0.114 L 7.199 0.114 L 6.901 0.412 Z M 4.5 0 L 4.5 -0.422 L 2.813 -0.422 L 2.813 0 L 2.813 0.422 L 4.5 0.422 L 4.5 0 Z M 2.813 0 L 2.813 -0.422 C 2.162 -0.422 1.631 -0.423 1.213 -0.367 C 0.784 -0.309 0.411 -0.184 0.114 0.114 L 0.412 0.412 L 0.71 0.71 C 0.825 0.596 0.99 0.515 1.326 0.47 C 1.674 0.423 2.138 0.422 2.813 0.422 L 2.813 0 Z M 0.412 0.412 L 0.114 0.114 C -0.184 0.411 -0.309 0.784 -0.367 1.213 C -0.423 1.631 -0.422 2.162 -0.422 2.813 L 0 2.813 L 0.422 2.813 C 0.422 2.138 0.423 1.674 0.47 1.326 C 0.515 0.99 0.596 0.825 0.71 0.71 L 0.412 0.412 Z M 0 2.813 L -0.422 2.813 L -0.422 8.438 L 0 8.438 L 0.422 8.438 L 0.422 2.813 L 0 2.813 Z M 0 8.438 L -0.422 8.438 C -0.422 9.088 -0.423 9.619 -0.367 10.037 C -0.309 10.466 -0.184 10.839 0.114 11.136 L 0.412 10.838 L 0.71 10.54 C 0.596 10.425 0.515 10.26 0.47 9.924 C 0.423 9.576 0.422 9.112 0.422 8.438 L 0 8.438 Z M 0.412 10.838 L 0.114 11.136 C 0.411 11.434 0.784 11.559 1.213 11.617 C 1.631 11.673 2.162 11.672 2.813 11.672 L 2.813 11.25 L 2.813 10.828 C 2.138 10.828 1.674 10.827 1.326 10.78 C 0.99 10.735 0.825 10.654 0.71 10.54 L 0.412 10.838 Z M 2.813 11.25 L 2.813 11.672 L 4.5 11.672 L 4.5 11.25 L 4.5 10.828 L 2.813 10.828 L 2.813 11.25 Z M 4.5 11.25 L 4.5 11.672 C 5.151 11.672 5.682 11.673 6.099 11.617 C 6.529 11.559 6.902 11.434 7.199 11.136 L 6.901 10.838 L 6.602 10.54 C 6.488 10.654 6.323 10.735 5.987 10.78 C 5.639 10.827 5.175 10.828 4.5 10.828 L 4.5 11.25 Z M 6.901 10.838 L 7.199 11.136 C 7.496 10.839 7.621 10.466 7.679 10.037 C 7.735 9.619 7.734 9.088 7.734 8.438 L 7.313 8.438 L 6.891 8.438 C 6.891 9.112 6.89 9.576 6.843 9.924 C 6.798 10.26 6.717 10.425 6.602 10.54 L 6.901 10.838 Z M 7.313 8.438 L 7.734 8.438 L 7.734 2.813 L 7.313 2.813 L 6.891 2.813 L 6.891 8.438 L 7.313 8.438 Z M 7.313 2.813 L 7.734 2.813 C 7.734 2.162 7.735 1.631 7.679 1.213 C 7.621 0.784 7.496 0.411 7.199 0.114 L 6.901 0.412 L 6.602 0.71 C 6.717 0.825 6.798 0.99 6.843 1.326 C 6.89 1.674 6.891 2.138 6.891 2.813 L 7.313 2.813 Z M 6.901 0.412 L 7.199 0.114 C 6.902 -0.184 6.529 -0.309 6.099 -0.367 C 5.682 -0.423 5.151 -0.422 4.5 -0.422 L 4.5 0 L 4.5 0.422 C 5.175 0.422 5.639 0.423 5.987 0.47 C 6.323 0.515 6.488 0.596 6.602 0.71 L 6.901 0.412 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("svg", {
    width: 2.250,
    height: 0.563,
    viewBox: "0 0 2.250 0.563",
    fill: "none",
    style: {
      position: "absolute",
      left: 3.625,
      top: 0.875,
      width: 2.25,
      height: 0.563,
      color: "rgb(0,0,0)"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 2.25 0 L 2.627 0.189 C 2.693 0.058 2.686 -0.097 2.609 -0.222 C 2.532 -0.346 2.396 -0.422 2.25 -0.422 L 2.25 0 Z M 0 0 L 0 -0.422 C -0.146 -0.422 -0.282 -0.346 -0.359 -0.222 C -0.436 -0.097 -0.443 0.058 -0.377 0.189 L 0 0 Z M 0.281 0.563 L -0.096 0.751 C -0.025 0.894 0.121 0.984 0.281 0.984 L 0.281 0.563 Z M 1.969 0.563 L 1.969 0.984 C 2.129 0.984 2.275 0.894 2.346 0.751 L 1.969 0.563 Z M 2.25 0 L 2.25 -0.422 L 0 -0.422 L 0 0 L 0 0.422 L 2.25 0.422 L 2.25 0 Z M 0 0 L -0.377 0.189 L -0.096 0.751 L 0.281 0.563 L 0.659 0.374 L 0.377 -0.189 L 0 0 Z M 0.281 0.563 L 0.281 0.984 L 1.969 0.984 L 1.969 0.563 L 1.969 0.141 L 0.281 0.141 L 0.281 0.563 Z M 1.969 0.563 L 2.346 0.751 L 2.627 0.189 L 2.25 0 L 1.873 -0.189 L 1.591 0.374 L 1.969 0.563 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 11,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, props.text2 ?? "01.02.03.04.05")), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(114,114,114)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text3 ?? "2 RUE D ENGHIEN - 75010 PARIS"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(114,114,114)",
      flexShrink: 0,
      alignSelf: "stretch",
      whiteSpace: "nowrap"
    }
  }, props.text4 ?? "Catégorie 1")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 0,
      transform: "matrix(0.707,0.707,-0.707,0.707,94.500,121)",
      transformOrigin: "0 0",
      width: 20,
      height: 20,
      backgroundColor: "rgb(53,44,184)"
    }
  })));
  const __impls = {
    // figma: type=Default
    "type=default": __body0,
    // figma: type=developped
    "type=developped": __body1
  };
  return (__impls[__vkey(props)] ?? __body1)();
}
Object.assign(__ds_scope, { MedecinDot, __ds_default_components_map_MedecinDot_pl9orn: MedecinDot });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/map/MedecinDot.jsx", error: String((e && e.message) || e) }); }

// components/map/MedecinPopupMulti.jsx
try { (() => {
// Intentional addition — the product brief explicitly calls out "multi-cabinets"
// doctors, but the source file only materializes MedecinDot's single-address popup.
// This extends the exact same card styling (white fill, 0.5px inset indigo-tint
// border, 10px padding) with a scrollable address list instead of one address line.
function MedecinPopupMulti({
  name = 'John Doe',
  specialty = 'médecin généraliste',
  sector = 'Secteur 1',
  addresses = [{
    address: '2 RUE D ENGHIEN - 75010 PARIS',
    phone: '01.02.03.04.05'
  }, {
    address: '18 AVENUE DE LA RÉPUBLIQUE - 75011 PARIS',
    phone: '01.09.08.07.06'
  }],
  className,
  style
} = {}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 220,
      background: '#fff',
      boxShadow: 'inset 0 0 0 0.5px var(--brand-primary-tint)',
      padding: 10,
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em',
      color: 'var(--text-primary)'
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 8,
      letterSpacing: '-0.03em',
      color: 'var(--brand-primary)',
      background: 'var(--brand-primary-tint)',
      padding: '2px 5px'
    }
  }, addresses.length, " lieux d'exercice")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.TagMedecin, {
    text1: specialty
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 500,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.03em'
    }
  }, sector)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      maxHeight: 130,
      overflowY: 'auto'
    }
  }, addresses.map((a, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 4,
      paddingTop: i > 0 ? 6 : 0,
      borderTop: i > 0 ? '1px solid var(--border-default)' : 'none'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 500,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.03em'
    }
  }, a.address), a.phone && /*#__PURE__*/React.createElement(__ds_scope.Phonenumber, {
    text1: a.phone
  })))));
}
Object.assign(__ds_scope, { MedecinPopupMulti, __ds_default_components_map_MedecinPopupMulti_1jwtfiz: MedecinPopupMulti });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/map/MedecinPopupMulti.jsx", error: String((e && e.message) || e) }); }

// components/map/UserMarker.jsx
try { (() => {
// Intentional addition — the source defines no distinct "your position" marker.
// Deliberately NOT red (no red exists anywhere in this file's palette) — uses the
// darkest brand indigo (--color-indigo-900) so it reads as "you" vs. the doctor
// pins' mid-indigo, while staying inside the sourced color system.
function UserMarker({
  className,
  style
} = {}) {
  return /*#__PURE__*/React.createElement("div", {
    className: className,
    style: {
      width: 20,
      height: 20,
      position: 'relative',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 4,
      top: 4,
      width: 12,
      height: 12,
      borderRadius: '50%',
      backgroundColor: 'var(--color-indigo-900)',
      boxShadow: '0 0 0 4px rgba(17,12,101,0.18)'
    }
  }));
}
Object.assign(__ds_scope, { UserMarker, __ds_default_components_map_UserMarker_yj6gmg: UserMarker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/map/UserMarker.jsx", error: String((e && e.message) || e) }); }

// components/search/FilterPanel.jsx
try { (() => {
// figma node: 11:164 FilterPanel
function FilterPanel(_p = {}) {
  const props = _p;
  return /*#__PURE__*/React.createElement("div", {
    className: props.className,
    style: {
      width: 350,
      backgroundColor: "rgb(255,255,255)",
      boxShadow: "inset 0 0 0 1px rgb(209,206,255)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "20px 20px 20px 20px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      position: "relative",
      color: "rgb(217,217,217)",
      ...props.style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 299,
      display: "flex",
      flexDirection: "column",
      gap: 20,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, "Choisir une adresse / une zone"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 4,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      backgroundColor: "rgb(244,244,244)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "8px 10px 8px 10px",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(192,192,192)",
      flexGrow: 1
    }
  }, "Rechercher une adresse...")), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, "me g\xE9olocaliser"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(114,114,114)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, "vous pouvez cliquer n\u2019importe ou sur la carte"))), /*#__PURE__*/React.createElement("svg", {
    height: 1,
    viewBox: "0 -0.500 299 1",
    fill: "none",
    style: {
      position: "relative",
      height: 1,
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 -0.5 L 0 0 L 299 0 L 299 -0.5 L 299 -1 L 0 -1 L 0 -0.5 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 8,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 3,
      alignItems: "flex-end",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "Pour une dur\xE9e maximum de :"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 20,
      backgroundColor: "rgb(53,44,184)",
      display: "flex",
      flexDirection: "row",
      gap: 10,
      padding: "2px 4px 2px 4px",
      justifyContent: "center",
      alignItems: "center",
      flexWrap: "nowrap",
      boxSizing: "border-box",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(255,255,255)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, "20min"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 8,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(114,114,114)",
      flexShrink: 0
    }
  }, "5min"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 8,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(114,114,114)",
      flexShrink: 0
    }
  }, "60min")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      height: 8,
      overflow: "hidden",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 2,
      width: 299,
      height: 4,
      backgroundColor: "rgb(244,244,244)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 0,
      top: 2,
      width: 121,
      height: 4,
      backgroundColor: "rgb(53,44,184)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 120,
      top: 0,
      width: 8,
      height: 8,
      borderRadius: 6,
      backgroundColor: "rgb(53,44,184)"
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 8,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(114,114,114)",
      flexShrink: 0
    }
  }, "Type de voyage :"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(114,114,114)",
      flexShrink: 0
    }
  }, "A pied"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(114,114,114)",
      flexShrink: 0
    }
  }, "V\xE9lo"), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(53,44,184)",
      flexShrink: 0
    }
  }, "Voiture"))), /*#__PURE__*/React.createElement("svg", {
    height: 1,
    viewBox: "0 -0.500 299 1",
    fill: "none",
    style: {
      position: "relative",
      height: 1,
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 -0.5 L 0 0 L 299 0 L 299 -0.5 L 299 -1 L 0 -1 L 0 -0.5 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "column",
      gap: 10,
      alignItems: "flex-start",
      flexWrap: "nowrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 12,
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, "Type de m\xE9decin"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: "6px 8px",
      alignItems: "center",
      flexWrap: "wrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(0,0,0)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "tout s\xE9lectionner /des\xE9lectionner"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 8,
      alignItems: "center",
      flexWrap: "wrap",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "m\xE9decin g\xE9n\xE9raliste")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "cardiologue")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "dermatologue")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "gyn\xE9cologue")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "ophtalmologue")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "ORL")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "p\xE9diatre")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "psychiatre")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "radiologue")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "rhumatologue")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "allergologue")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "g\xE9riatre")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex",
      flexDirection: "row",
      gap: 2,
      alignItems: "center",
      flexWrap: "nowrap",
      flexShrink: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: 8,
      height: 8,
      backgroundColor: "rgb(244,244,244)",
      boxShadow: "inset 0 0 0 1px rgb(0,0,0)",
      flexShrink: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      whiteSpace: "nowrap",
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(0,0,0)",
      flexShrink: 0
    }
  }, "neurologue")))), /*#__PURE__*/React.createElement("svg", {
    height: 1,
    viewBox: "0 -0.500 299 1",
    fill: "none",
    style: {
      position: "relative",
      height: 1,
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M 0 -0.5 L 0 0 L 299 0 L 299 -0.5 L 299 -1 L 0 -1 L 0 -0.5 Z",
    fill: "currentColor",
    fillRule: "nonzero"
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "relative",
      fontFamily: "Geist, -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif",
      fontWeight: 500,
      fontSize: 10,
      lineHeight: "100%",
      letterSpacing: "-0.030em",
      color: "rgb(114,114,114)",
      flexShrink: 0,
      alignSelf: "stretch"
    }
  }, "Donn\xE9es : annuaire sant\xE9 CNAM (data.gouv.fr)")));
}
Object.assign(__ds_scope, { FilterPanel, __ds_default_components_search_FilterPanel_1go3mgl: FilterPanel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/search/FilterPanel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/CoverageScreen.jsx
try { (() => {
// "Carte de chaleur des médecins de France" — national density heatmap screen.
// The source file defines the legend swatches (loose rectangles on the canvas)
// but never composed a full heatmap frame — this recreates the intended layout
// from those tokens: header, specialty filter, macro map + legend.

function CoverageScreen({
  ds
}) {
  const {
    Header
  } = ds;
  const legend = [{
    c: '#000000',
    label: 'nulle'
  }, {
    c: '#110C65'
  }, {
    c: '#352CB8'
  }, {
    c: '#8A83F2'
  }, {
    c: '#D1CEFF'
  }, {
    c: '#FFFFFF'
  }, {
    c: '#C0C0C0'
  }, {
    c: '#D9D9D9'
  }, {
    c: '#F4F4F4',
    border: true,
    label: 'forte'
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1512,
      height: 900,
      background: '#fff',
      overflow: 'hidden',
      position: 'relative',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement(Header, {
    text1: "Trouver un m\xE9decin",
    text2: "Carte de chaleur des m\xE9decins de France",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 20,
      top: 85,
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      width: 220
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      fontWeight: 500,
      letterSpacing: '-0.03em'
    }
  }, "Filtrer par sp\xE9cialit\xE9"), /*#__PURE__*/React.createElement("select", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em',
      padding: '8px 10px',
      background: 'var(--surface-muted)',
      border: 'none',
      color: '#000'
    }
  }, /*#__PURE__*/React.createElement("option", null, "Toutes sp\xE9cialit\xE9s"), /*#__PURE__*/React.createElement("option", null, "m\xE9decin g\xE9n\xE9raliste"), /*#__PURE__*/React.createElement("option", null, "cardiologue"), /*#__PURE__*/React.createElement("option", null, "p\xE9diatre"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 65,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, #d9d9d9 0%, #8a83f2 35%, #352cb8 60%, #110c65 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-sans)',
      fontWeight: 600,
      fontSize: 14,
      color: '#fff',
      letterSpacing: '-0.03em',
      textShadow: '0 1px 6px rgba(0,0,0,0.3)'
    }
  }, "Heatmap area (density surface over France \u2014 not part of the source file)")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 20,
      bottom: 24,
      background: '#fff',
      boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
      padding: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      fontWeight: 500,
      color: 'var(--text-secondary)',
      letterSpacing: '-0.03em',
      marginBottom: 6
    }
  }, "Densit\xE9 m\xE9dicale"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      height: 24,
      width: 216
    }
  }, legend.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      flex: 1,
      background: s.c,
      boxShadow: s.border ? 'inset 0 0 0 1px #000' : 'none'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: 8,
      fontWeight: 500,
      color: 'var(--text-secondary)',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement("span", null, "peu de m\xE9decins"), /*#__PURE__*/React.createElement("span", null, "forte concentration"))));
}
window.CoverageScreen = CoverageScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/CoverageScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/app/SearchScreen.jsx
try { (() => {
// "Trouver un médecin" — main search screen, composed from the real design-system
// components so every piece is visible in context. Interactive: type in the address
// field, toggle transport mode, click a doctor pin to open its popup.

function SearchScreen({
  ds
}) {
  const {
    Header,
    MedecinDot,
    Cluster,
    UserMarker,
    MedecinPopupMulti,
    SearchInput,
    GeolocationButton,
    TransportButton,
    SpecialtyOption,
    LoadingOverlay,
    ResultCounter,
    TagMedecin,
    Phonenumber
  } = ds;
  const [addr, setAddr] = React.useState('');
  const [addrState, setAddrState] = React.useState('empty');
  const [mode, setMode] = React.useState('Voiture');
  const [time, setTime] = React.useState(20);
  const [openPin, setOpenPin] = React.useState(null);
  const [loading, setLoading] = React.useState(false);
  const specialties = ['médecin généraliste', 'cardiologue', 'dermatologue', 'gynécologue', 'ophtalmologue', 'ORL', 'pédiatre', 'psychiatre'];
  const [selected, setSelected] = React.useState(['médecin généraliste']);
  const toggleSpec = s => setSelected(cur => cur.includes(s) ? cur.filter(x => x !== s) : [...cur, s]);
  const onAddr = v => {
    setAddr(v);
    setAddrState(v ? 'typing' : 'empty');
  };
  const pins = [{
    id: 1,
    left: '40%',
    top: '32%',
    name: 'Dr. Aïcha Benali',
    spec: 'cardiologue',
    phone: '01.42.33.10.20',
    address: '12 RUE DE RIVOLI - 75004 PARIS'
  }, {
    id: 2,
    left: '58%',
    top: '52%',
    name: 'Dr. Marc Lefèvre',
    spec: 'pédiatre',
    phone: '01.45.66.22.10',
    address: '8 BD VOLTAIRE - 75011 PARIS'
  }, {
    id: 3,
    left: '67%',
    top: '26%',
    name: 'Dr. Sophie Nguyen',
    spec: 'dermatologue',
    phone: '01.44.55.90.31',
    address: '30 RUE DU BAC - 75007 PARIS'
  }];
  const pctTime = (time - 5) / 55 * 100;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1512,
      height: 900,
      background: '#fff',
      overflow: 'hidden',
      position: 'relative',
      fontFamily: 'var(--font-sans)'
    }
  }, /*#__PURE__*/React.createElement(Header, {
    text1: "Trouver un m\xE9decin",
    text2: "Carte de chaleur des m\xE9decins de France",
    style: {
      width: '100%'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 65,
      right: 0,
      bottom: 0,
      background: '#e9e9e9',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      fontSize: 12,
      color: '#a8a8a8',
      letterSpacing: '-0.03em'
    }
  }, "Map area (Leaflet / OSM tiles \u2014 not part of the source file)"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '32%',
      top: '16%',
      width: '42%',
      height: '62%',
      background: 'rgba(53,44,184,0.10)',
      boxShadow: 'inset 0 0 0 1px rgba(53,44,184,0.35)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '50%',
      top: '46%'
    }
  }, /*#__PURE__*/React.createElement(UserMarker, null)), pins.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    style: {
      position: 'absolute',
      left: p.left,
      top: p.top,
      zIndex: openPin === p.id ? 5 : 1
    }
  }, openPin === p.id ? /*#__PURE__*/React.createElement("div", {
    style: {
      transform: 'translate(-50%, -100%)'
    }
  }, /*#__PURE__*/React.createElement(MedecinDot, {
    type: "developped",
    text1: p.name,
    text2: p.phone,
    text3: p.address,
    text4: "Secteur 1"
  })) : /*#__PURE__*/React.createElement("div", {
    onClick: () => setOpenPin(p.id),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(MedecinDot, {
    type: "default"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: '25%',
      top: '62%'
    }
  }, /*#__PURE__*/React.createElement(Cluster, {
    size: "medium",
    count: 24
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: '6%',
      top: '18%'
    }
  }, /*#__PURE__*/React.createElement(MedecinPopupMulti, {
    name: "Dr. Julien Roy",
    specialty: "ophtalmologue"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 390,
      top: 16
    }
  }, /*#__PURE__*/React.createElement(ResultCounter, {
    label: `${pins.length + 24} médecins dans la zone`
  })), loading && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: '50%',
      left: '55%',
      transform: 'translate(-50%,-50%)'
    }
  }, /*#__PURE__*/React.createElement(LoadingOverlay, {
    label: "Calcul de la zone..."
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 20,
      top: 85,
      width: 350,
      background: '#fff',
      boxShadow: '0 4px 24px rgba(0,0,0,0.10), inset 0 0 0 1px var(--brand-primary-tint)',
      padding: 20,
      boxSizing: 'border-box',
      display: 'flex',
      flexDirection: 'column',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em'
    }
  }, "Choisir une adresse / une zone"), /*#__PURE__*/React.createElement(SearchInput, {
    state: addrState,
    value: addr,
    onChange: onAddr,
    onClear: () => {
      setAddr('');
      setAddrState('empty');
    },
    suggestions: ['12 rue de Rivoli, 75004 Paris', '12 rue Rivoli, 69002 Lyon'],
    onSelectSuggestion: v => {
      setAddr(v);
      setAddrState('filled');
    }
  }), /*#__PURE__*/React.createElement(GeolocationButton, {
    onClick: () => {
      setLoading(true);
      setTimeout(() => setLoading(false), 1200);
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      fontSize: 10,
      letterSpacing: '-0.03em',
      color: 'var(--text-secondary)'
    }
  }, "vous pouvez cliquer n'importe o\xF9 sur la carte")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-default)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-end',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em'
    }
  }, "Pour une dur\xE9e maximum de :"), /*#__PURE__*/React.createElement("span", {
    style: {
      background: 'var(--brand-primary)',
      color: '#fff',
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em',
      padding: '2px 4px'
    }
  }, time, "min")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      fontWeight: 500,
      fontSize: 8,
      color: 'var(--text-secondary)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "5min"), /*#__PURE__*/React.createElement("span", null, "60min")), /*#__PURE__*/React.createElement("input", {
    type: "range",
    min: "5",
    max: "60",
    value: time,
    onChange: e => setTime(+e.target.value),
    style: {
      width: '100%',
      accentColor: 'var(--brand-primary)',
      height: 8,
      marginTop: 4
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em',
      color: 'var(--text-secondary)'
    }
  }, "Type de voyage :"), ['A pied', 'Vélo', 'Voiture'].map(m => /*#__PURE__*/React.createElement(TransportButton, {
    key: m,
    label: m,
    active: mode === m,
    onClick: () => setMode(m)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-default)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      fontSize: 12,
      letterSpacing: '-0.03em'
    }
  }, "Type de m\xE9decin"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '6px 8px'
    }
  }, specialties.map(s => /*#__PURE__*/React.createElement("div", {
    key: s,
    onClick: () => toggleSpec(s),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 2,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 8,
      height: 8,
      boxShadow: 'inset 0 0 0 1px #000',
      background: selected.includes(s) ? '#000' : 'var(--surface-muted)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      fontSize: 10,
      letterSpacing: '-0.03em'
    }
  }, s))))), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 1,
      background: 'var(--border-default)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500,
      fontSize: 10,
      letterSpacing: '-0.03em',
      color: 'var(--text-secondary)'
    }
  }, "Donn\xE9es : annuaire sant\xE9 CNAM (data.gouv.fr)")));
}
window.SearchScreen = SearchScreen;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/app/SearchScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.BackLink = __ds_scope.BackLink;

__ds_ns.ErrorOverlay = __ds_scope.ErrorOverlay;

__ds_ns.LoadingOverlay = __ds_scope.LoadingOverlay;

__ds_ns.ResultCounter = __ds_scope.ResultCounter;

__ds_ns.GeolocationButton = __ds_scope.GeolocationButton;

__ds_ns.SearchInput = __ds_scope.SearchInput;

__ds_ns.SpecialtyDropdown = __ds_scope.SpecialtyDropdown;

__ds_ns.SpecialtyOption = __ds_scope.SpecialtyOption;

__ds_ns.TransportButton = __ds_scope.TransportButton;

__ds_ns.Cluster = __ds_scope.Cluster;

__ds_ns.Header = __ds_scope.Header;

__ds_ns.MedecinDot = __ds_scope.MedecinDot;

__ds_ns.MedecinPopupMulti = __ds_scope.MedecinPopupMulti;

__ds_ns.Phonenumber = __ds_scope.Phonenumber;

__ds_ns.TagMedecin = __ds_scope.TagMedecin;

__ds_ns.UserMarker = __ds_scope.UserMarker;

__ds_ns.FilterPanel = __ds_scope.FilterPanel;

})();
