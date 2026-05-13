import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { concoursModules } from '../../data/concours';

const C: Record<string, { bg: string; accent: string }> = {
  medicine: { bg: '#fef2f2', accent: '#ef4444' },
  engineering: { bg: '#eff6ff', accent: '#3b82f6' },
  business: { bg: '#fff7ed', accent: '#f97316' },
  public_service: { bg: '#f0fdf4', accent: '#22c55e' },
  architecture: { bg: '#faf5ff', accent: '#8b5cf6' },
  technology: { bg: '#ecfeff', accent: '#06b6d4' },
};

export default function ConcoursWorlds() {
  const ref = useRef(null);
  const v = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section ref={ref} style={{ padding: '80px 20px', background: '#f9fafb' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}}>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: '#f7941d', textTransform: 'uppercase', marginBottom: 8 }}>
            🎯 Choisissez votre parcours
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: '#1a1a2e', marginBottom: 8 }}>
            Mondes de Concours
          </h2>
          <p style={{ fontSize: 15, color: '#888', maxWidth: 450, margin: '0 auto 40px' }}>
            Simulations, corrections IA et préparation complète pour chaque concours.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 16 }}>
          {concoursModules.map((mod, i) => {
            const c = C[mod.type] || { bg: '#f8f9fa', accent: '#6b7280' };
            return (
              <motion.div key={mod.id}
                initial={{ opacity:0, y:25 }} animate={v ? { opacity:1, y:0 } : {}}
                transition={{ delay: i * 0.08 }}>
                <Link to={`/training?concours=${mod.id}`} style={{ textDecoration: 'none' }}>
                  <motion.div style={{
                    background: '#fff', borderRadius: 18, padding: 24, border: '1px solid #f0f0f0',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.04)', textAlign: 'left', cursor: 'pointer', height: '100%',
                  }} whileHover={{ y: -6, boxShadow: '0 12px 35px rgba(0,0,0,0.1)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                      <div style={{ width: 52, height: 52, borderRadius: 14, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>
                        {mod.icon}
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 8, color: c.accent, background: `${c.accent}12` }}>
                        Rang {mod.difficulty}
                      </span>
                    </div>
                    <h3 style={{ fontSize: 17, fontWeight: 700, color: '#1a1a2e', marginBottom: 4 }}>{mod.name}</h3>
                    <p style={{ fontSize: 12, color: '#999', marginBottom: 16 }}>{mod.subjects.slice(0, 3).join(' · ')}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ display: 'flex', gap: 16, fontSize: 11, color: '#aaa' }}>
                        <span>{mod.totalQuestions} questions</span>
                        <span>{mod.timeLimit} min</span>
                        <span>{mod.successRate}% réussite</span>
                      </div>
                      <ChevronRight size={16} color="#ccc" />
                    </div>
                  </motion.div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
