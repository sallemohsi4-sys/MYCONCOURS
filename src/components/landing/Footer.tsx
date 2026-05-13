export default function Footer() {
  return (
    <footer style={{ background: '#1e3a5f', color: '#fff', padding: '50px 20px 30px' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 40, marginBottom: 40 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <img src="/images/logo.png" alt="" style={{ height: 28, filter: 'brightness(0) invert(1)' }} onError={(e) => { (e.target as HTMLImageElement).style.display='none'; }} />
              <span style={{ fontSize: 16, fontWeight: 800 }}>My<span style={{ color: '#f7941d' }}>Concours</span></span>
            </div>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
              Plateforme IA de préparation aux concours marocains.
            </p>
          </div>
          {[
            { title: 'Plateforme', items: ['Entraînement', 'Écoles', 'Mentor IA', 'Classement'] },
            { title: 'Concours', items: ['Médecine', 'Ingénierie', 'Commerce', 'CPGE'] },
            { title: 'Support', items: ['Centre d\'aide', 'Contact', 'Confidentialité'] },
          ].map(col => (
            <div key={col.title}>
              <h4 style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, color: 'rgba(255,255,255,0.3)', marginBottom: 14, textTransform: 'uppercase' }}>{col.title}</h4>
              {col.items.map(item => (
                <a key={item} href="#" style={{ display: 'block', fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', marginBottom: 8 }}>{item}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)' }}>© 2024 MyConcours AI. Tous droits réservés.</p>
          <div style={{ display: 'flex', gap: 20 }}>
            {['Twitter', 'Instagram', 'LinkedIn'].map(s => (
              <a key={s} href="#" style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
