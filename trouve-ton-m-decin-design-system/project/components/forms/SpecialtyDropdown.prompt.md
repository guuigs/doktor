Searchable, categorized specialty picker — closed and open states, with an empty-results message. This is an ALTERNATE pattern to `FilterPanel`'s sourced checkbox grid (better suited to the product's real 39-specialty list), not a replacement for it.

```jsx
<SpecialtyDropdown open={false} />
<SpecialtyDropdown open selected="cardiologue" />
<SpecialtyDropdown open searchValue="xyz" />
```
