import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { schools } from '../../data/schools';

export default function SchoolMap() {
  const ref = useRef(null);
  const v = useInView(ref, { once: true, margin: '-60px' });
  const [search, setSearch] = useState('');

  const filtered = schools.filter(s =>
    !search || s.name.toLowerCase().includes(search.toLowerCase()) || s.shortName.toLowerCase().includes(search.toLowerCase())
  ).slice(0, 6);

  return (
    <section ref={ref} style={{ padding: '80px 20px', background: '#f9fafb' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}}>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: '#f7941d', textTransform: 'uppercase', marginBottom: 8 }}>
            🏫 +20 Écoles & Instituts
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: '#1a1a2e', marginBottom: 8 }}>
            Explorez les Écoles
          </h2>
          <p style={{ fontSize: 15, color: '#888', maxWidth: 420, margin: '0 auto 32px' }}>
            Trouvez l'école parfaite avec nos recommandations IA personnalisées.
          </p>
        </motion.div>

        {/* Search */}
        <div style={{ maxWidth: 400, margin: '0 auto 32px', position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher une école..."
            style={{
              width: '100%', padding: '12px 16px 12px 40px', borderRadius: 14, border: '2px solid #f0f0f0',
              fontSize: 14, outline: 'none', background: '#fff',
            }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {filtered.map((s, i) => (
            <motion.div key={s.id}
              initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}}
              transition={{ delay: 0.1 + i * 0.06 }}>
              <motion.div style={{
                background: '#fff', borderRadius: 18, padding: 20, border: '1px solid #f0f0f0',
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)', textAlign: 'left',
              }} whileHover={{ y: -4, boxShadow: '0 8px 25px rgba(0,0,0,0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 8, background: '#f3f4f6', color: '#888' }}>
                    {s.type.replace('_', ' ')}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#22c55e' }}>{s.aiRecommendation}% match</span>
                </div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 }}>{s.shortName}</h3>
                <p style={{ fontSize: 12, color: '#aaa', marginBottom: 10, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</p>
                <div style={{ display: 'flex', gap: 16, fontSize: 11, color: '#aaa' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={12} /> {s.city}</span>
                  <span>Admission {s.admissionRate}%</span>
                  <span>Seuil {s.thresholdScore}/20</span>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        <Link to="/schools" style={{ display: 'inline-block', marginTop: 32, fontSize: 14, fontWeight: 700, color: '#1e3a5f', textDecoration: 'none' }}>
          Voir toutes les écoles →
        </Link>
      </div>
    </section>
  );
}
