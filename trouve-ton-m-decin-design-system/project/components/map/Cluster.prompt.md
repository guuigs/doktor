Map cluster marker — a lavender square with a white plus glyph, standing in for a group of doctor pins at low zoom levels.

```jsx
<Cluster />
<Cluster size="medium" count={42} />
<Cluster size="large" count="120+" />
```

Notes: the 30×30 plus-glyph version is the sourced default (fixed size, no count). `size` and `count` are an intentional extension for the product's real small/medium/large (<10, 10-99, 100+) clustering — scaling stays proportional to the source's exact 30/16/2px ratios.
