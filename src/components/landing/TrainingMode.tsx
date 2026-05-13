import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Timer, CheckCircle, XCircle, Brain, RotateCcw } from 'lucide-react';

const q = {
  question: 'Quelle est la principale fonction des mitochondries dans la cellule ?',
  options: ['Synthèse des protéines', "Production d'ATP", 'Stockage du calcium', 'Division cellulaire'],
  correct: 1,
  explanation: "Les mitochondries sont les centrales énergétiques de la cellule, produisant l'ATP par phosphorylation oxydative.",
};

export default function TrainingMode() {
  const ref = useRef(null);
  const v = useInView(ref, { once: true, margin: '-60px' });
  const [sel, setSel] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const [timer, setTimer] = useState(30);

  useEffect(() => {
    if (!v || done) return;
    const id = setInterval(() => setTimer(t => t <= 0 ? 0 : t - 1), 1000);
    return () => clearInterval(id);
  }, [v, done]);

  const pick = (i: number) => { if (done) return; setSel(i); setDone(true); };
  const reset = () => { setSel(null); setDone(false); setTimer(30); };

  return (
    <section ref={ref} style={{ padding: '80px 20px', background: '#fff' }}>
      <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}}>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: '#1e3a5f', textTransform: 'uppercase', marginBottom: 8 }}>
            🧪 Testez le Système
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: '#1a1a2e', marginBottom: 8 }}>
            Essayez une Question
          </h2>
          <p style={{ fontSize: 15, color: '#888', marginBottom: 32 }}>L'IA analyse et corrige en temps réel.</p>
        </motion.div>

        <motion.div style={{
          background: '#fff', borderRadius: 20, overflow: 'hidden',
          border: '1px solid #e5e7eb', boxShadow: '0 4px 25px rgba(0,0,0,0.08)',
        }} initial={{ opacity:0, y:25 }} animate={v ? { opacity:1, y:0 } : {}} transition={{ delay:0.15 }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', background: '#1e3a5f', color: '#fff', fontSize: 13, fontWeight: 700 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Brain size={16} /> Biologie · Médecine
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Timer size={14} />
              <span style={{ color: timer < 10 ? '#fca5a5' : '#fff' }}>00:{timer.toString().padStart(2, '0')}</span>
            </div>
          </div>

          <div style={{ padding: 24, textAlign: 'left' }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: '#1a1a2e', marginBottom: 20 }}>{q.question}</h3>

            {q.options.map((opt, i) => {
              const isRight = i === q.correct;
              const isPicked = i === sel;
              let border = '#e5e7eb', bg = '#fafafa';
              if (done) {
                if (isRight) { border = '#22c55e'; bg = '#f0fdf4'; }
                else if (isPicked) { border = '#ef4444'; bg = '#fef2f2'; }
              }
              return (
                <motion.button key={i} onClick={() => pick(i)}
                  style={{
                    width: '100%', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 12,
                    padding: 14, borderRadius: 14, border: `2px solid ${border}`, background: bg,
                    cursor: done ? 'default' : 'pointer', marginBottom: 8, transition: 'all 0.2s',
                  }}
                  whileHover={!done ? { x: 4 } : {}}>
                  <span style={{
                    width: 32, height: 32, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 700, border: '1px solid #ddd', background: '#fff', flexShrink: 0,
                  }}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span style={{ fontSize: 14, fontWeight: 500, color: '#333', flex: 1 }}>{opt}</span>
                  {done && isRight && <CheckCircle size={18} color="#22c55e" />}
                  {done && isPicked && !isRight && <XCircle size={18} color="#ef4444" />}
                </motion.button>
              );
            })}

            {done && (
              <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
                style={{ marginTop: 16, padding: 16, borderRadius: 14, background: '#e8f0fe' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                  <Brain size={14} color="#1e3a5f" />
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#1e3a5f', letterSpacing: 1 }}>ANALYSE IA</span>
                </div>
                <p style={{ fontSize: 13, color: '#555', marginBottom: 8 }}>{q.explanation}</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: sel === q.correct ? '#22c55e' : '#ef4444' }}>
                  {sel === q.correct ? '✓ Correct — +20 XP' : '✗ Incorrect — Continuez!'}
                </p>
                <button onClick={reset} style={{
                  marginTop: 12, display: 'flex', alignItems: 'center', gap: 4,
                  fontSize: 13, fontWeight: 600, color: '#1e3a5f', background: 'none', border: 'none', cursor: 'pointer',
                }}>
                  <RotateCcw size={12} /> Réessayer
                </button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
