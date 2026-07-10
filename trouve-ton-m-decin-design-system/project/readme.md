# Trouve ton Médecin — Design System

**Company:** Doktor
**Product:** Trouve ton Médecin — a French PWA that answers "which doctors can I reach in X minutes from home?" using real travel-time isochrones (road/bike/foot network via Valhalla), not straight-line distance.

## Sources
- Figma file: `TrouveTonMedecin.fig` (mounted read-only, explored via the fig_* tools). Single page ("Page-1"), 22 frames — a small, early-stage UI file covering the search screen, header, map markers, and a filter panel. Two "MacBook Pro 14" frames represent the two product screens (one is a rough gray wireframe, the other has the finished header + hero text).
- Product brief (pasted by the user): describes the full feature set, tech stack (Next.js 14, TypeScript, Tailwind, Leaflet, Valhalla, API BAN, Supabase + PostGIS), and data source (182,100 geocoded doctors from the Annuaire Santé CNAM, data.gouv.fr).
- No GitHub repo or codebase was attached — this system is built entirely from the Figma file plus the product brief.

## Product context
Two screens exist in the source:
1. **Trouver un médecin** (search / home) — user picks a location (map click, GPS, or address search), sets a max travel time (5–60 min) and transport mode, filters by specialty (39 specialties in the real product; 13 are laid out in the source frame), and sees clustered doctor pins with expandable popups.
2. **Carte de chaleur des médecins de France** (coverage heatmap) — a national density map to spot medical deserts, filterable by specialty.

## Index
- `styles.css` — root stylesheet, imports everything under `tokens/`.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`.
- `assets/` — logo mark + lockup (black & indigo colorways), phone icon.
- `components/map/` — `Header`, `MedecinDot`, `Cluster`, `TagMedecin`, `Phonenumber` (+ `.prompt.md` usage notes, `@dsCard` demo HTML).
- `components/search/` — `FilterPanel` (+ prompt + card).
- `guidelines/` — foundation specimen cards (colors, type, spacing, brand) shown in the Design System tab.
- `ui_kits/app/` — click-through recreation of both product screens.
- `SKILL.md` — portable skill file for Claude Code / other agents.

## Components
| Component | Family (Figma) | Notes |
|---|---|---|
| `Header` | standalone | Top nav bar: logo + 2 nav links |
| `MedecinDot` | 1 set, 2 variants (`default` / `developped`) | Map pin, collapsed and expanded popup |
| `Cluster` | standalone (extended) | Grouped-pin map marker; `size`/`count` added |
| `TagMedecin` | standalone | Specialty badge chip |
| `Phonenumber` | standalone | Phone number chip with icon |
| `FilterPanel` | top-level frame ("FilterPanel") | Search sidebar: address, time slider, transport toggle, specialty grid |
| `TransportButton` | — (new) | Clickable transport-mode toggle |
| `SearchInput` | — (new) | Address field: empty/typing/loading/filled + suggestions |
| `GeolocationButton` | — (new) | Button-ized "me géolocaliser" |
| `SpecialtyOption` | — (new) | One row of `SpecialtyDropdown` |
| `SpecialtyDropdown` | — (new) | Alternate, searchable specialty picker |
| `UserMarker` | — (new) | "Your position" map pin |
| `MedecinPopupMulti` | — (new) | Popup for a doctor with several cabinets |
| `LoadingOverlay` | — (new) | Map/zone/coverage loading state |
| `ErrorOverlay` | — (new) | Error state (introduces `--color-error`) |
| `ResultCounter` | — (new) | Result/stat count chip |
| `BackLink` | — (new) | Back-navigation link |

This is the complete component inventory the source file defines (1 component set + 4 standalone components, per its metadata) plus `FilterPanel`, plus a batch of **intentional additions** (below) built at the user's explicit request from a proposed product component tree.

**Intentional additions:**
- `FilterPanel` is not one of the 5 named Figma "components" (which are popups/badges/chips) — it's the search sidebar, materialized from the top-level Figma frame literally named "FilterPanel" (node `11:164`). Included because it's the file's only reusable full-panel layout; name taken verbatim from the source.
- The remaining 12 components above were requested explicitly by the user, who supplied a proposed product component tree (interaction states, popups, and overlays the app needs but the Figma file never designed). Each is built from the sourced tokens/type/spacing only, and each file's header comment states exactly what's new and why. Two are flagged as deliberate deviations rather than straight extensions:
  - **`SpecialtyDropdown`** is an *alternate* pattern to `FilterPanel`'s sourced checkbox grid, not a replacement — the proposed tree suggested a searchable dropdown, which suits the product's real 39-specialty list better, but the sourced default UI is still the checkbox grid.
  - **`UserMarker`** intentionally does *not* use red (as the proposed tree suggested) — no red exists anywhere in this file's palette, so it uses the darkest brand indigo instead to stay in-system.
  - The proposed tree's heatmap legend ("gradient vert→rouge") was **not** adopted — the source file's own loose legend swatches (see `guidelines/colors-heatmap.card.html`) are a monochrome indigo→gray→white scale with no green or red at all, and that's what `CoverageScreen` in the UI kit uses. Green/red is a generic heatmap convention, not this brand's.
  - `--color-error` (used only by `ErrorOverlay`) is the one genuinely new token — oklch-derived to match the brand indigo's lightness/chroma weight rather than importing a stock red.

## Content fundamentals
The source file has very little copy — a handful of UI labels and one hero line — but it's consistent enough to read a voice from:
- **Language:** French, for a French public-data product. All UI copy is in French ("Trouver un médecin", "Choisir une adresse / une zone", "me géolocaliser").
- **Address form:** Doktor speaks to the user directly and informally — "**me** géolocaliser" (let me geolocate) and "**vous** pouvez cliquer n'importe où sur la carte" (you can click anywhere on the map) both appear, i.e. first-person for the user's own action, second-person ("vous", the polite/formal you) when instructing. No brand-voice "we" appears anywhere.
- **Casing:** sentence case throughout, including nav labels ("Trouver un médecin", not "Trouver Un Médecin"). No all-caps except the one address example baked into a placeholder ("2 RUE D ENGHIEN - 75010 PARIS"), which reads as sourced-data formatting (CNAM registry casing), not a UI convention.
- **Tone:** plain, instructional, utilitarian — short imperative/infinitive phrases ("Choisir une adresse / une zone", "Pour une durée maximum de :"). No taglines, no marketing adjectives, no exclamation points.
- **Numbers & units:** always abbreviated inline with the number, no space — "20min", "5min", "60min".
- **Emoji:** none in the file. The product brief mentions a 📍 pin glyph for the geolocate action conceptually, but the Figma UI itself uses a plain text label ("me géolocaliser") with no icon — treat emoji as unused in real UI chrome.
- **Data attribution:** the app is transparent about its data source in the UI itself — a permanent footnote reads "Données : annuaire santé CNAM (data.gouv.fr)". Keep this pattern for any screen that surfaces the doctor dataset.

## Visual foundations
- **Color:** a narrow, single-hue brand system — one indigo/violet (`#352CB8`) as the only saturated color in the whole file, plus a lavender tint (`#D1CEFF`) for soft fills (badges, marker card borders, cluster fill) and a near-black shade (`#110C65`) and mid-tone (`#8A83F2`) that appear only in the loose legend swatches (likely reserved for the heatmap). Everything else is grayscale (black text, `#727272` muted text, `#C0C0C0` placeholder text, `#D9D9D9` hairlines, `#F4F4F4` fills) plus pure white surfaces. There is exactly one off-palette accent (`#9747FF`, used once as a stroke) — treat it as noise, not a real token.
- **Type:** one family, Geist, at exactly two weights (500 Medium for ~87% of all text, 600 SemiBold reserved for the nav bar and the one hero headline). Every single text layer in the file uses 100% line-height and -0.03em letter-spacing — apply both globally, they are not situational. Sizes are small and dense (8–14px) for all UI chrome, jumping straight to 80px for the one hero display line — there is no middle-ground "H2/H3" scale defined.
- **Spacing:** tight and specific, not a 4/8 grid — real values include 2, 3, 6, 7, 10 and 20px. Card/sidebar padding is a flat 20px; internal stacks use 4–10px gaps; chip-level spacing (icon-to-label) is 2–4px.
- **Backgrounds:** flat white surfaces only. No photography, no illustration, no gradients, no textures/patterns/grain anywhere in the file.
- **Corner radii:** almost entirely square (0px) — this is a hard-edged, technical/utilitarian interface. The only rounded values found are 1px (a tiny icon swatch), 5px (the map marker popup card), and 6px (the slider thumb dot).
- **Borders & "shadows":** the file uses inset 0.5–1px hairline strokes (`box-shadow: inset 0 0 0 …px`) to fake borders rather than real `border` or drop shadows — e.g. the FilterPanel's whole edge, the marker popup card, the phone-number chip. There are no soft/blurred drop shadows, no elevation system, and no glassmorphism/blur anywhere in the source.
- **Animation:** none specified — the file is static frames with no transition/easing data. Treat hover/press states as undefined; if a kit needs them, use simple opacity or the brand indigo as an active-state color (see the transport-mode toggle, where the active option — "Voiture" — simply switches from gray to indigo text, no weight or size change).
- **Layout rules:** the header is a fixed top bar (65px, full-width, 1px bottom hairline) with the logo pinned left and nav links pinned right; the filter sidebar is a fixed 350px-wide panel that floats over the map, not a full-height column — it has a visible drop shadow of its own in the UI kit (added here for map-over-content legibility; the source frame shows it edge-to-edge with only an inset border, no elevation).
- **Imagery:** none present — no photography, avatars, or brand illustration exists in the file. Where a photo might normally go (map tiles, doctor photos) leave a labeled gray placeholder, as done in the UI kit map area.
- **Transparency/blur:** not used anywhere in the source.

## Iconography
- No icon font, icon library, or SVG icon set is defined in the file — only two bespoke glyphs exist: the phone-handset icon (used in `Phonenumber`/`MedecinDot`, extracted verbatim to `assets/icon-phone.svg`) and the plus/cluster glyph (built directly into `Cluster`). The close ("×") glyph on the marker popup is a small custom vector, materialized as part of `MedecinDot`.
- No emoji, no Unicode symbol characters, and no PNG icons appear anywhere in the file — despite the product brief mentioning a 📍 pin emoji for the geolocate button, the actual Figma UI renders that as plain text ("me géolocaliser") with no glyph at all.
- Checkboxes in `FilterPanel` are hand-drawn squares (8×8px, 1px inset border), not a checkbox component from an icon set — recreate them the same way rather than substituting a UI-library checkbox icon.
- If a consuming project needs a broader icon set (settings, chevrons, etc. — none of which exist in the source), the closest-fit substitute given this file's hard-edged, thin, geometric style would be a stroke-based set like Lucide or Heroicons (outline) at 1.5px stroke — flagged here as a substitution, not sourced from the file.

## Caveats
- The Figma file is small and early-stage: no design tokens/variables were defined (all values are raw), no named text styles, and only 2 font/weight combinations exist.
- No map imagery, tile data, or heatmap gradient composition exists in the source — the map areas in the UI kit are labeled placeholders, and the heatmap gradient direction is inferred from loose legend swatches found on the canvas (see Visual Foundations).
- The specialty checkbox grid in the source only lists 13 of the product's 39 specialties; `FilterPanel` reproduces exactly those 13.
