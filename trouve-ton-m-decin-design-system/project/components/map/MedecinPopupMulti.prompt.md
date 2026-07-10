Marker popup for a doctor with several cabinets/addresses — the product brief calls this out ("multi-cabinets") but the source file only shows a single-address popup (`MedecinDot`). Same card styling, extended with a badge + scrollable address list.

```jsx
<MedecinPopupMulti name="Dr. Aïcha Benali" specialty="cardiologue" addresses={[
  { address: '2 RUE D ENGHIEN - 75010 PARIS', phone: '01.02.03.04.05' },
  { address: '18 AVENUE DE LA RÉPUBLIQUE - 75011 PARIS', phone: '01.09.08.07.06' },
]} />
```
