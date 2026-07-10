Address search field for the FilterPanel — the source only defines the empty placeholder state; this adds typing/loading/filled + a suggestions dropdown, all in the file's exact input styling.

```jsx
<SearchInput state="empty" />
<SearchInput state="typing" value="12 rue" suggestions={["12 rue de Rivoli, Paris", "12 rue Rivoli, Lyon"]} />
<SearchInput state="loading" value="12 rue de Rivoli" />
<SearchInput state="filled" value="12 Rue de Rivoli, 75004 Paris" onClear={() => {}} />
```
