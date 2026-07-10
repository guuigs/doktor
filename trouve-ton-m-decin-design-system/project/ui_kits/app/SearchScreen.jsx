// "Trouver un médecin" — main search screen, composed from the real design-system
// components so every piece is visible in context. Interactive: type in the address
// field, toggle transport mode, click a doctor pin to open its popup.

function SearchScreen({ ds }) {
  const {
    Header, MedecinDot, Cluster, UserMarker, MedecinPopupMulti,
    SearchInput, GeolocationButton, TransportButton, SpecialtyOption,
    LoadingOverlay, ResultCounter, TagMedecin, Phonenumber,
  } = ds;

  const [addr, setAddr] = React.useState('');
  const [addrState, setAddrState] = React.useState('empty');
  const [mode, setMode] = React.useState('Voiture');
  const [time, setTime] = React.useState(20);
  const [openPin, setOpenPin] = React.useState(null);
  const [loading, setLoading] = React.useState(false);

  const specialties = ['médecin généraliste', 'cardiologue', 'dermatologue', 'gynécologue', 'ophtalmologue', 'ORL', 'pédiatre', 'psychiatre'];
  const [selected, setSelected] = React.useState(['médecin généraliste']);
  const toggleSpec = (s) => setSelected((cur) => cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s]);

  const onAddr = (v) => { setAddr(v); setAddrState(v ? 'typing' : 'empty'); };

  const pins = [
    { id: 1, left: '40%', top: '32%', name: 'Dr. Aïcha Benali', spec: 'cardiologue', phone: '01.42.33.10.20', address: '12 RUE DE RIVOLI - 75004 PARIS' },
    { id: 2, left: '58%', top: '52%', name: 'Dr. Marc Lefèvre', spec: 'pédiatre', phone: '01.45.66.22.10', address: '8 BD VOLTAIRE - 75011 PARIS' },
    { id: 3, left: '67%', top: '26%', name: 'Dr. Sophie Nguyen', spec: 'dermatologue', phone: '01.44.55.90.31', address: '30 RUE DU BAC - 75007 PARIS' },
  ];

  const pctTime = ((time - 5) / 55) * 100;

  return (
    <div style={{ width: 1512, height: 900, background: '#fff', overflow: 'hidden', position: 'relative', fontFamily: 'var(--font-sans)' }}>
      <Header text1="Trouver un médecin" text2="Carte de chaleur des médecins de France" style={{ width: '100%' }} />

      {/* Map surface */}
      <div style={{ position: 'absolute', left: 0, top: 65, right: 0, bottom: 0, background: '#e9e9e9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontWeight: 500, fontSize: 12, color: '#a8a8a8', letterSpacing: '-0.03em' }}>
          Map area (Leaflet / OSM tiles — not part of the source file)
        </span>

        {/* isochrone zone */}
        <div style={{ position: 'absolute', left: '32%', top: '16%', width: '42%', height: '62%', background: 'rgba(53,44,184,0.10)', boxShadow: 'inset 0 0 0 1px rgba(53,44,184,0.35)' }} />

        {/* user location */}
        <div style={{ position: 'absolute', left: '50%', top: '46%' }}><UserMarker /></div>

        {/* doctor pins */}
        {pins.map((p) => (
          <div key={p.id} style={{ position: 'absolute', left: p.left, top: p.top, zIndex: openPin === p.id ? 5 : 1 }}>
            {openPin === p.id ? (
              <div style={{ transform: 'translate(-50%, -100%)' }}>
                <MedecinDot type="developped" text1={p.name} text2={p.phone} text3={p.address} text4="Secteur 1" />
              </div>
            ) : (
              <div onClick={() => setOpenPin(p.id)} style={{ cursor: 'pointer' }}><MedecinDot type="default" /></div>
            )}
          </div>
        ))}

        {/* cluster */}
        <div style={{ position: 'absolute', left: '25%', top: '62%' }}><Cluster size="medium" count={24} /></div>

        {/* multi-address popup example */}
        <div style={{ position: 'absolute', right: '6%', top: '18%' }}>
          <MedecinPopupMulti name="Dr. Julien Roy" specialty="ophtalmologue" />
        </div>

        {/* result counter */}
        <div style={{ position: 'absolute', left: 390, top: 16 }}>
          <ResultCounter label={`${pins.length + 24} médecins dans la zone`} />
        </div>

        {loading && (
          <div style={{ position: 'absolute', top: '50%', left: '55%', transform: 'translate(-50%,-50%)' }}>
            <LoadingOverlay label="Calcul de la zone..." />
          </div>
        )}
      </div>

      {/* Filter sidebar — composed live from real components */}
      <div style={{ position: 'absolute', left: 20, top: 85, width: 350, background: '#fff', boxShadow: '0 4px 24px rgba(0,0,0,0.10), inset 0 0 0 1px var(--brand-primary-tint)', padding: 20, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Address */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span style={{ fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em' }}>Choisir une adresse / une zone</span>
          <SearchInput
            state={addrState}
            value={addr}
            onChange={onAddr}
            onClear={() => { setAddr(''); setAddrState('empty'); }}
            suggestions={['12 rue de Rivoli, 75004 Paris', '12 rue Rivoli, 69002 Lyon']}
            onSelectSuggestion={(v) => { setAddr(v); setAddrState('filled'); }}
          />
          <GeolocationButton onClick={() => { setLoading(true); setTimeout(() => setLoading(false), 1200); }} />
          <span style={{ fontWeight: 500, fontSize: 10, letterSpacing: '-0.03em', color: 'var(--text-secondary)' }}>vous pouvez cliquer n'importe où sur la carte</span>
        </div>

        <div style={{ height: 1, background: 'var(--border-default)' }} />

        {/* Time + transport */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3 }}>
            <span style={{ fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em' }}>Pour une durée maximum de :</span>
            <span style={{ background: 'var(--brand-primary)', color: '#fff', fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em', padding: '2px 4px' }}>{time}min</span>
          </div>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 500, fontSize: 8, color: 'var(--text-secondary)' }}><span>5min</span><span>60min</span></div>
            <input type="range" min="5" max="60" value={time} onChange={(e) => setTime(+e.target.value)}
              style={{ width: '100%', accentColor: 'var(--brand-primary)', height: 8, marginTop: 4 }} />
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <span style={{ fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em', color: 'var(--text-secondary)' }}>Type de voyage :</span>
            {['A pied', 'Vélo', 'Voiture'].map((m) => (
              <TransportButton key={m} label={m} active={mode === m} onClick={() => setMode(m)} />
            ))}
          </div>
        </div>

        <div style={{ height: 1, background: 'var(--border-default)' }} />

        {/* Specialty checkboxes (sourced pattern) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <span style={{ fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em' }}>Type de médecin</span>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 8px' }}>
            {specialties.map((s) => (
              <div key={s} onClick={() => toggleSpec(s)} style={{ display: 'flex', alignItems: 'center', gap: 2, cursor: 'pointer' }}>
                <div style={{ width: 8, height: 8, boxShadow: 'inset 0 0 0 1px #000', background: selected.includes(s) ? '#000' : 'var(--surface-muted)' }} />
                <span style={{ fontWeight: 500, fontSize: 10, letterSpacing: '-0.03em' }}>{s}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ height: 1, background: 'var(--border-default)' }} />
        <span style={{ fontWeight: 500, fontSize: 10, letterSpacing: '-0.03em', color: 'var(--text-secondary)' }}>Données : annuaire santé CNAM (data.gouv.fr)</span>
      </div>
    </div>
  );
}
window.SearchScreen = SearchScreen;
