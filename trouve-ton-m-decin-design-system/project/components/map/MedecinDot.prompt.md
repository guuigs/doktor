Map marker for a single doctor. `type="default"` is the collapsed diamond pin; `type="developped"` is the expanded popup card (name, close glyph, specialty tag, phone chip, address, category) with the same diamond pin anchored at its bottom.

```jsx
<MedecinDot type="developped" text1="Dr. Aïcha Benali" text2="01.42.33.10.20" text3="12 RUE DE RIVOLI - 75004 PARIS" text4="Secteur 1" />
<MedecinDot type="default" />
```

Notes: composes `TagMedecin` internally for the specialty badge. The popup card corner and marker rotation values are exact — the diamond pin is a 20×20 square rotated 45°, not a drawn teardrop shape.
