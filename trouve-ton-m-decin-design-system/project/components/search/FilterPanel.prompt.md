The left-hand search/filter sidebar for "Trouver un médecin": address search, geolocate + map-click hints, a travel-time slider (5–60 min) with mode toggle (à pied / vélo / voiture), and a 39-specialty checkbox grid with a select-all row, ending in a data-source footnote.

```jsx
<FilterPanel />
```

Notes: 350px fixed width in the source. This recreation hard-codes the 13 specialty labels visible in the source frame — the product defines 39 across categories; extend the grid with the same chip pattern (8×8 square swatch + 10px label, 2px gap) for the remaining ones. Slider fill/thumb and mode-toggle active state (indigo text) are cosmetic-only, not wired to real state.
