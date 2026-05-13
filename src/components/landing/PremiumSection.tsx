import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Zap, Crown, Lock } from 'lucide-react';

const plans = [
  {
    name: 'Gratuit', price: '0', desc: 'Commencez gratuitement',
    features: [
      { t: '5 simulations', ok: true }, { t: 'Corrections basiques', ok: true },
      { t: '3 quêtes/jour', ok: true }, { t: 'Prédictions avancées', ok: false },
      { t: 'Entraînement illimité', ok: false }, { t: 'Mentor IA', ok: false },
    ],
    cta: 'Commencer', pop: false,
  },
  {
    name: 'Premium', price: '99', desc: 'Tout débloquer',
    features: [
      { t: 'Simulations illimitées', ok: true }, { t: 'Analyses IA complètes', ok: true },
      { t: 'Quêtes illimitées', ok: true }, { t: 'Prédictions avancées', ok: true },
      { t: 'Entraînement personnalisé', ok: true }, { t: 'Mentor IA (illimité)', ok: true },
    ],
    cta: 'Passer à Premium', pop: true,
  },
];

export default function PremiumSection() {
  const ref = useRef(null);
  const v = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} style={{ padding: '80px 20px', background: '#fff' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}}>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: '#f7941d', textTransform: 'uppercase', marginBottom: 8 }}>
            💎 Power Up
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: '#1a1a2e', marginBottom: 8 }}>
            Passez au Premium
          </h2>
          <p style={{ fontSize: 15, color: '#888', maxWidth: 400, margin: '0 auto 40px' }}>
            Supprimez toutes les limites et maximisez votre réussite.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {plans.map((p, i) => (
            <motion.div key={p.name}
              initial={{ opacity:0, y:25 }} animate={v ? { opacity:1, y:0 } : {}} transition={{ delay: i*0.1 }}>
              <motion.div style={{
                background: '#fff', borderRadius: 20, padding: 32, textAlign: 'left',
                border: p.pop ? '2px solid #f7941d' : '1px solid #f0f0f0',
                boxShadow: p.pop ? '0 8px 35px rgba(247,148,29,0.15)' : '0 2px 12px rgba(0,0,0,0.04)',
                position: 'relative',
              }} whileHover={{ y: -4 }}>
                {p.pop && (
                  <span style={{
                    position: 'absolute', top: -12, right: 20, display: 'flex', alignItems: 'center', gap: 4,
                    padding: '5px 14px', borderRadius: 20, background: '#f7941d', color: '#fff', fontSize: 11, fontWeight: 700,
                  }}>
                    <Crown size={12} /> POPULAIRE
                  </span>
                )}
                <h3 style={{ fontSize: 20, fontWeight: 800, color: p.pop ? '#f7941d' : '#1a1a2e', marginBottom: 4 }}>{p.name}</h3>
                <p style={{ fontSize: 12, color: '#999', marginBottom: 16 }}>{p.desc}</p>
                <div style={{ marginBottom: 24 }}>
                  <span style={{ fontSize: 42, fontWeight: 900, color: p.pop ? '#f7941d' : '#1a1a2e' }}>{p.price}</span>
                  <span style={{ fontSize: 14, color: '#999', marginLeft: 4 }}>MAD/mois</span>
                </div>
                <div style={{ marginBottom: 24 }}>
                  {p.features.map((f, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      {f.ok ? <Check size={16} color={p.pop ? '#f7941d' : '#22c55e'} /> : <Lock size={16} color="#ddd" />}
                      <span style={{ fontSize: 14, color: f.ok ? '#555' : '#ccc' }}>{f.t}</span>
                    </div>
                  ))}
                </div>
                <motion.button style={{
                  width: '100%', padding: '14px 0', borderRadius: 14, border: p.pop ? 'none' : '2px solid #1e3a5f',
                  background: p.pop ? 'linear-gradient(135deg, #f7941d, #fbb040)' : 'transparent',
                  color: p.pop ? '#fff' : '#1e3a5f', fontSize: 14, fontWeight: 700, cursor: 'pointer',
                  boxShadow: p.pop ? '0 4px 15px rgba(247,148,29,0.3)' : 'none',
                }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  {p.pop && <Zap size={14} style={{ display: 'inline', marginRight: 4 }} />}{p.cta}
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
