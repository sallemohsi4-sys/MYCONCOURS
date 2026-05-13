import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ranks = [
  { r: 'E', name: 'Novice', xp: '0', color: '#94a3b8', done: true },
  { r: 'D', name: 'Apprenti', xp: '1K', color: '#22c55e', done: true },
  { r: 'C', name: 'Érudit', xp: '5K', color: '#3b82f6', done: true },
  { r: 'B', name: 'Guerrier', xp: '15K', color: '#8b5cf6', done: false },
  { r: 'A', name: 'Élite', xp: '40K', color: '#f7941d', done: false },
  { r: 'S', name: 'Légende', xp: '100K', color: '#ef4444', done: false },
];

const skills = [
  { name: 'Biologie', pct: 70, color: '#22c55e' },
  { name: 'Chimie', pct: 50, color: '#3b82f6' },
  { name: 'Physique', pct: 40, color: '#8b5cf6' },
  { name: 'Maths', pct: 60, color: '#1e3a5f' },
  { name: 'Français', pct: 80, color: '#f7941d' },
];

export default function ProgressionSystem() {
  const ref = useRef(null);
  const v = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} style={{ padding: '80px 20px', background: '#fff' }}>
      <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}}>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: '#1e3a5f', textTransform: 'uppercase', marginBottom: 8 }}>
            🎮 Système RPG
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: '#1a1a2e', marginBottom: 8 }}>
            Progression Gamifiée
          </h2>
          <p style={{ fontSize: 15, color: '#888', maxWidth: 420, margin: '0 auto 40px' }}>
            Montez en rang, gagnez de l'XP et débloquez des succès comme dans un jeu.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 20 }}>
          {/* Ranks */}
          <motion.div style={{ background: '#fff', borderRadius: 20, padding: 24, border: '1px solid #f0f0f0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', textAlign: 'left' }}
            initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}} transition={{ delay:0.1 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#1a1a2e' }}>⚔️ Rangs</h3>
            {ranks.map((r, i) => (
              <motion.div key={r.r} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', borderRadius: 12, marginBottom: 4,
                background: r.done ? `${r.color}08` : 'transparent', opacity: r.done ? 1 : 0.4,
              }} initial={{ opacity:0, x:-10 }} animate={v ? { opacity: r.done ? 1 : 0.4, x:0 } : {}} transition={{ delay:0.15+i*0.05 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, border: `2px solid ${r.color}`, color: r.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 14, background: `${r.color}10` }}>
                  {r.r}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 700, color: r.done ? r.color : '#ccc' }}>{r.name}</p>
                  <p style={{ fontSize: 10, color: '#aaa' }}>{r.xp} XP</p>
                </div>
                {r.done && <span style={{ fontSize: 11, color: '#22c55e', fontWeight: 700 }}>✓</span>}
              </motion.div>
            ))}
          </motion.div>

          {/* Skills */}
          <motion.div style={{ background: '#fff', borderRadius: 20, padding: 24, border: '1px solid #f0f0f0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', textAlign: 'left' }}
            initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}} transition={{ delay:0.2 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#1a1a2e' }}>🌳 Compétences</h3>
            {skills.map((s, i) => (
              <div key={s.name} style={{ marginBottom: 16 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#555' }}>{s.name}</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: s.color }}>{s.pct}%</span>
                </div>
                <div style={{ width: '100%', height: 8, borderRadius: 8, background: '#f3f4f6', overflow: 'hidden' }}>
                  <motion.div style={{ height: '100%', borderRadius: 8, background: s.color }}
                    initial={{ width: 0 }} animate={v ? { width: `${s.pct}%` } : {}}
                    transition={{ duration: 1, delay: 0.3 + i * 0.08 }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop: 20, padding: 14, borderRadius: 12, background: '#e8f0fe', textAlign: 'center' }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#1e3a5f' }}>XP Total: 12,450</p>
              <p style={{ fontSize: 11, color: '#888', marginTop: 2 }}>Prochain rang dans 2,550 XP</p>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div style={{ background: '#fff', borderRadius: 20, padding: 24, border: '1px solid #f0f0f0', boxShadow: '0 2px 12px rgba(0,0,0,0.04)', textAlign: 'left' }}
            initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}} transition={{ delay:0.3 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, marginBottom: 16, color: '#1a1a2e' }}>🏆 Succès</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { icon: '👣', title: 'Premiers Pas', ok: true },
                { icon: '⭐', title: 'Étoile Montante', ok: true },
                { icon: '🎯', title: 'Chasseur', ok: true },
                { icon: '🛡️', title: 'Guerrier B', ok: false },
                { icon: '⚔️', title: 'Tueur d\'Examens', ok: false },
                { icon: '👑', title: 'Légende S', ok: false },
              ].map((a, i) => (
                <motion.div key={a.title} style={{
                  padding: 14, borderRadius: 12, textAlign: 'center', opacity: a.ok ? 1 : 0.3,
                  background: a.ok ? '#f8f9fa' : '#fafafa', border: `1px solid ${a.ok ? '#e5e7eb' : '#f0f0f0'}`,
                }} initial={{ opacity:0, scale:0.9 }} animate={v ? { opacity: a.ok ? 1 : 0.3, scale:1 } : {}} transition={{ delay:0.3+i*0.05 }}>
                  <div style={{ fontSize: 24, marginBottom: 4 }}>{a.icon}</div>
                  <p style={{ fontSize: 11, fontWeight: 600, color: '#555' }}>{a.title}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
