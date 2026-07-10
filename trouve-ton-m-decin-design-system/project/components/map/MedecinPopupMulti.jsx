import { TagMedecin } from './TagMedecin.jsx';
import { Phonenumber } from './Phonenumber.jsx';

// Intentional addition — the product brief explicitly calls out "multi-cabinets"
// doctors, but the source file only materializes MedecinDot's single-address popup.
// This extends the exact same card styling (white fill, 0.5px inset indigo-tint
// border, 10px padding) with a scrollable address list instead of one address line.
export function MedecinPopupMulti({
  name = 'John Doe',
  specialty = 'médecin généraliste',
  sector = 'Secteur 1',
  addresses = [
    { address: '2 RUE D ENGHIEN - 75010 PARIS', phone: '01.02.03.04.05' },
    { address: '18 AVENUE DE LA RÉPUBLIQUE - 75011 PARIS', phone: '01.09.08.07.06' },
  ],
  className,
  style,
} = {}) {
  return (
    <div className={className} style={{
      width: 220,
      background: '#fff',
      boxShadow: 'inset 0 0 0 0.5px var(--brand-primary-tint)',
      padding: 10,
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      fontFamily: 'var(--font-sans)',
      boxSizing: 'border-box',
      ...style,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontWeight: 500, fontSize: 12, letterSpacing: '-0.03em', color: 'var(--text-primary)' }}>{name}</span>
        <span style={{
          fontWeight: 600, fontSize: 8, letterSpacing: '-0.03em', color: 'var(--brand-primary)',
          background: 'var(--brand-primary-tint)', padding: '2px 5px',
        }}>{addresses.length} lieux d'exercice</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <TagMedecin text1={specialty} />
        <span style={{ fontSize: 10, fontWeight: 500, color: 'var(--text-secondary)', letterSpacing: '-0.03em' }}>{sector}</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxHeight: 130, overflowY: 'auto' }}>
        {addresses.map((a, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 4, paddingTop: i > 0 ? 6 : 0, borderTop: i > 0 ? '1px solid var(--border-default)' : 'none' }}>
            <span style={{ fontSize: 10, fontWeight: 500, color: 'var(--text-secondary)', letterSpacing: '-0.03em' }}>{a.address}</span>
            {a.phone && <Phonenumber text1={a.phone} />}
          </div>
        ))}
      </div>
    </div>
  );
}
export default MedecinPopupMulti;
