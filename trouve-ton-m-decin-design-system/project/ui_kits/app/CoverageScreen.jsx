// "Carte de chaleur des médecins de France" — national density heatmap screen.
// The source file defines the legend swatches (loose rectangles on the canvas)
// but never composed a full heatmap frame — this recreates the intended layout
// from those tokens: header, specialty filter, macro map + legend.

function CoverageScreen({ ds }) {
  const { Header } = ds;
  const legend = [
    { c: '#000000', label: 'nulle' },
    { c: '#110C65' },
    { c: '#352CB8' },
    { c: '#8A83F2' },
    { c: '#D1CEFF' },
    { c: '#FFFFFF' },
    { c: '#C0C0C0' },
    { c: '#D9D9D9' },
    { c: '#F4F4F4', border: true, label: 'forte' },
  ];

  return (
    <div style={{ width: 1512, height: 900, background: '#fff', overflow: 'hidden', position: 'relative', fontFamily: 'var(--font-sans)' }}>
      <Header text1="Trouver un médecin" text2="Carte de chaleur des médecins de France" style={{ width: '100%' }} />

      <div style={{ position: 'absolute', left: 20, top: 85, display: 'flex', flexDirection: 'column', gap: 8, width: 220 }}>
        <span style={{ fontSize: 12, fontWeight: 500, letterSpacing: '-0.03em' }}>Filtrer par spécialité</span>
        <select style={{
          fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em',
          padding: '8px 10px', background: 'var(--surface-muted)', border: 'none', color: '#000',
        }}>
          <option>Toutes spécialités</option>
          <option>médecin généraliste</option>
          <option>cardiologue</option>
          <option>pédiatre</option>
        </select>
      </div>

      <div style={{
        position: 'absolute', left: 0, top: 65, right: 0, bottom: 0,
        background: 'linear-gradient(135deg, #d9d9d9 0%, #8a83f2 35%, #352cb8 60%, #110c65 100%)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 14, color: '#fff', letterSpacing: '-0.03em', textShadow: '0 1px 6px rgba(0,0,0,0.3)' }}>
          Heatmap area (density surface over France — not part of the source file)
        </span>
      </div>

      <div style={{ position: 'absolute', right: 20, bottom: 24, background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.10)', padding: 12 }}>
        <div style={{ fontSize: 10, fontWeight: 500, color: 'var(--text-secondary)', letterSpacing: '-0.03em', marginBottom: 6 }}>
          Densité médicale
        </div>
        <div style={{ display: 'flex', height: 24, width: 216 }}>
          {legend.map((s, i) => (
            <div key={i} style={{ flex: 1, background: s.c, boxShadow: s.border ? 'inset 0 0 0 1px #000' : 'none' }} />
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 8, fontWeight: 500, color: 'var(--text-secondary)', marginTop: 4 }}>
          <span>peu de médecins</span>
          <span>forte concentration</span>
        </div>
      </div>
    </div>
  );
}
window.CoverageScreen = CoverageScreen;
