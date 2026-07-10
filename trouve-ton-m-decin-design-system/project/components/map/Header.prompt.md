Top navigation bar for the Doktor app: logo lockup on the left, two nav links on the right. Bordered bottom edge, white surface, no shadow beyond a 1px hairline.

```jsx
<Header text1="Trouver un médecin" text2="Carte de chaleur des médecins de France" style={{ width: '100%' }} />
```

Notes: fixed 65px height in the source; width is normally 100% of the viewport. The two `text*` props are the two nav-link labels — there is no active/current-page state defined in the source (add one deliberately if a kit needs it).
