import { useState, useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Send, Bot, User } from 'lucide-react';

const msgs = [
  { role: 'ai', text: "Bienvenue! Je suis votre mentor IA. Comment puis-je vous aider?" },
  { role: 'user', text: "Je veux préparer le concours de médecine." },
  { role: 'ai', text: "Excellent choix! Voici votre plan:\n📌 Priorité 1 — Biologie\n📌 Priorité 2 — Chimie & Physique\n📌 Priorité 3 — Maths & Français\n\nJe recommande 3h/jour de préparation." },
  { role: 'user', text: "Génère un plan d'étude pour cette semaine" },
  { role: 'ai', text: "📋 Plan Semaine:\nLun: Biologie (2h)\nMar: Chimie (2h)\nMer: Physique (2h)\nJeu: Bio + Mock Exam\nVen: Maths + Français\nSam: Simulation Complète 🔥\nDim: Révision\n\n⚡ XP estimé: 1,200 XP" },
];

export default function AIMentor() {
  const ref = useRef(null);
  const v = useInView(ref, { once: true, margin: '-60px' });
  const [visible, setVisible] = useState(1);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!v) return;
    const timers = msgs.map((_, i) => i > 0 ? setTimeout(() => setVisible(i + 1), i * 1800) : null);
    return () => timers.forEach(t => t && clearTimeout(t));
  }, [v]);

  useEffect(() => { chatRef.current && (chatRef.current.scrollTop = chatRef.current.scrollHeight); }, [visible]);

  return (
    <section ref={ref} style={{ padding: '80px 20px', background: '#f9fafb' }}>
      <div style={{ maxWidth: 600, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity:0, y:20 }} animate={v ? { opacity:1, y:0 } : {}}>
          <p style={{ fontSize: 13, fontWeight: 700, letterSpacing: 2, color: '#1e3a5f', textTransform: 'uppercase', marginBottom: 8 }}>
            🤖 Votre Guide Personnel
          </p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 40px)', fontWeight: 900, color: '#1a1a2e', marginBottom: 8 }}>
            Mentor IA
          </h2>
          <p style={{ fontSize: 15, color: '#888', marginBottom: 32 }}>Un assistant IA spécialisé dans l'éducation marocaine.</p>
        </motion.div>

        <motion.div style={{
          background: '#fff', borderRadius: 20, overflow: 'hidden',
          border: '1px solid #e5e7eb', boxShadow: '0 4px 25px rgba(0,0,0,0.08)',
        }} initial={{ opacity:0, y:25 }} animate={v ? { opacity:1, y:0 } : {}} transition={{ delay:0.15 }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '14px 20px', borderBottom: '1px solid #f0f0f0' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#1e3a5f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={18} color="#fff" />
            </div>
            <div style={{ textAlign: 'left' }}>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>MyConcours AI</p>
              <p style={{ fontSize: 11, color: '#22c55e', fontWeight: 600 }}>● En ligne</p>
            </div>
          </div>

          {/* Messages */}
          <div ref={chatRef} style={{ padding: 16, maxHeight: 350, overflowY: 'auto', background: '#fafafa' }}>
            {msgs.slice(0, visible).map((m, i) => (
              <motion.div key={i} initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }}
                style={{ display: 'flex', gap: 10, marginBottom: 12, flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 8, flexShrink: 0,
                  background: m.role === 'ai' ? '#1e3a5f' : '#f7941d',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {m.role === 'ai' ? <Bot size={14} color="#fff" /> : <User size={14} color="#fff" />}
                </div>
                <div style={{
                  maxWidth: '75%', padding: '10px 14px', borderRadius: 16, fontSize: 13, lineHeight: 1.6,
                  background: m.role === 'ai' ? '#fff' : '#1e3a5f',
                  color: m.role === 'ai' ? '#333' : '#fff',
                  border: m.role === 'ai' ? '1px solid #eee' : 'none',
                  textAlign: 'left', whiteSpace: 'pre-line',
                }}>
                  {m.text}
                </div>
              </motion.div>
            ))}
            {visible < msgs.length && (
              <div style={{ display: 'flex', gap: 10 }}>
                <div style={{ width: 28, height: 28, borderRadius: 8, background: '#1e3a5f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bot size={14} color="#fff" />
                </div>
                <div style={{ padding: '10px 14px', borderRadius: 16, background: '#fff', border: '1px solid #eee' }}>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[0,1,2].map(d => <span key={d} style={{ width: 6, height: 6, borderRadius: '50%', background: '#ccc', animation: 'float 1s ease-in-out infinite', animationDelay: `${d*0.15}s` }} />)}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div style={{ display: 'flex', gap: 10, padding: 14, borderTop: '1px solid #f0f0f0', background: '#fff' }}>
            <input placeholder="Posez une question..." style={{
              flex: 1, padding: '10px 14px', borderRadius: 12, border: '2px solid #f0f0f0', fontSize: 13, outline: 'none',
            }} />
            <button style={{
              padding: '10px 16px', borderRadius: 12, border: 'none', cursor: 'pointer',
              background: '#1e3a5f', color: '#fff',
            }}>
              <Send size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
