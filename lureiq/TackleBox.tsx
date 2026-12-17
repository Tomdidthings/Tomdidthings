import { Plus } from 'lucide-react';

export default function TackleBox() {
  const lures = [
    { type: 'Crankbait', name: 'Strike King KVD', color: 'Sexy Shad', size: '1/2 oz', active: true },
    { type: 'Spinnerbait', name: 'Booyah Pond Magic', color: 'Firetiger', size: '3/16 oz', active: true },
    { type: 'Soft Plastic', name: 'Yamamoto Senko', color: 'Green Pumpkin', size: '5"', active: false },
    { type: 'Jig', name: 'Football Jig', color: 'Black/Blue', size: '3/8 oz', active: false }
  ];

  return (
    <div className="animate-fade-in" style={{ height: '100vh', display: 'flex', flexDirection: 'column', paddingBottom: '80px' }}>
      <div style={{ padding: '3rem 1.5rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 className="text-display-md" style={{ color: 'var(--primary)' }}>Tackle Box</h1>
      </div>

      {/* Chips Filter Row */}
      <div style={{ 
        padding: '0 1.5rem 1rem', display: 'flex', gap: '0.5rem', 
        overflowX: 'auto', flexWrap: 'nowrap'
      }}>
        {['All', 'Crankbaits', 'Plastics', 'Jigs', 'Topwater'].map((filter, i) => (
          <button key={i} style={{
            padding: '0.5rem 1rem', borderRadius: 'var(--radius-full)', whiteSpace: 'nowrap',
            backgroundColor: i === 0 ? 'var(--primary-container)' : 'var(--surface-container-high)',
            color: i === 0 ? 'var(--on-primary-container)' : 'var(--on-surface-variant)'
          }}>
            <span className="text-label-md">{filter}</span>
          </button>
        ))}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 1.5rem 2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {lures.map((lure, i) => (
          <div key={i} style={{
            backgroundColor: 'var(--surface-container-low)',
            borderRadius: 'var(--radius-md)', padding: '1rem',
            border: '1px solid var(--outline-variant)',
            display: 'flex', gap: '1rem'
          }}>
            <div style={{ width: '60px', height: '60px', backgroundColor: 'var(--surface-container-highest)', borderRadius: 'var(--radius-sm)' }}></div>
            <div style={{ flex: 1 }}>
              <span className="text-label-md" style={{ color: 'var(--primary)' }}>{lure.type.toUpperCase()}</span>
              <h3 className="text-title-lg">{lure.name}</h3>
              <p className="text-body-md" style={{ color: 'var(--on-surface-variant)' }}>{lure.color} • {lure.size}</p>
            </div>
          </div>
        ))}
      </div>

      <button disabled aria-label="Add lure (preview only)" style={{
        position: 'fixed', bottom: '100px', right: '1.5rem', zIndex: 30,
        width: '64px', height: '64px', borderRadius: '50%',
        backgroundColor: 'var(--primary)', color: 'var(--on-primary)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 8px 24px rgba(255, 182, 147, 0.3)'
      }}>
        <Plus size={32} />
      </button>


    </div>
  );
}
