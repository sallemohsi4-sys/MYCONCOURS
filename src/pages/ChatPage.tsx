import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Sparkles, BookOpen, GraduationCap, Brain } from 'lucide-react';

interface Msg { role: 'user' | 'ai'; text: string; }

const aiResponses: Record<string, string> = {
  'médecine': "🏥 **Concours de Médecine**\n\nVoici votre plan de préparation:\n\n📌 **Biologie** — Priorité 1 (coeff. élevé)\n📌 **Chimie Organique** — Priorité 2\n📌 **Physique** — Priorité 3\n📌 **Maths + Français** — Complémentaire\n\n📊 Seuil d'admission: ~14/20\n⏱️ Recommandation: 3-4h/jour\n\n💡 Conseil: Commencez par les annales des 5 dernières années!",
  'ensa': "⚙️ **Concours ENSA**\n\nPlan stratégique:\n\n📌 **Maths** — Analyse + Algèbre (40%)\n📌 **Physique** — Mécanique + Électricité (30%)\n📌 **SVT/Chimie** — Selon filière (20%)\n📌 **Français** — Compréhension (10%)\n\n📊 Seuil: ~13/20 selon l'école\n🎯 Il y a 11 ENSA au Maroc\n\n💡 Focalisez-vous sur les exercices de logique!",
  'cpge': "📚 **Classes Préparatoires (CPGE)**\n\nGuide CPGE:\n\n📌 **MPSI/MP** — Maths + Physique intensifs\n📌 **TSI** — Sciences industrielles\n📌 **ECT/ECS** — Économie et commerce\n\n📊 Dossier scolaire: moyenne > 15/20\n⏱️ Préparation: 2 ans intensifs\n\n💡 La CPGE ouvre les portes des grandes écoles d'ingénieurs et de commerce!",
  'plan': "📋 **Plan d'Étude Personnalisé — Semaine Type**\n\n🗓️ **Lundi**: Maths (2h) + Exercices\n🗓️ **Mardi**: Physique/Chimie (2h) + QCM\n🗓️ **Mercredi**: Biologie/SVT (2h)\n🗓️ **Jeudi**: Révision + Simulation\n🗓️ **Vendredi**: Français + Culture G (1.5h)\n🗓️ **Samedi**: 🔥 Examen Blanc Complet (3h)\n🗓️ **Dimanche**: Repos + Révision légère\n\n⚡ XP estimé: ~1,200 XP/semaine\n🎯 Objectif: +5% par semaine sur votre score global",
  'stress': "🧘 **Gestion du Stress**\n\nConseils pour rester serein:\n\n1️⃣ **Respirez** — Technique 4-7-8\n2️⃣ **Planifiez** — Un planning clair réduit l'anxiété\n3️⃣ **Dormez** — Minimum 7h/nuit\n4️⃣ **Bougez** — 30 min de sport/jour\n5️⃣ **Positivez** — Visualisez votre réussite\n\n💡 Le stress modéré est normal et peut même améliorer vos performances. L'essentiel est de le gérer!",
  'école': "🏫 **Orientation — Quelle école choisir?**\n\nPour vous orienter, considérez:\n\n1️⃣ Vos matières fortes\n2️⃣ Vos objectifs de carrière\n3️⃣ La localisation souhaitée\n4️⃣ Le taux d'admission\n\n🎯 Top écoles par domaine:\n• Médecine → FMPM, FMPR\n• Ingénierie → EMI, ENSIAS, EHTP\n• Commerce → ENCG, ISCAE\n• Technologie → EST, FST\n\n💡 Utilisez notre page Écoles pour des recommandations IA personnalisées!",
};

function findAIResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('médecine') || lower.includes('medecine') || lower.includes('docteur') || lower.includes('médical'))
    return aiResponses['médecine'];
  if (lower.includes('ensa') || lower.includes('ingénieur') || lower.includes('ingenieur') || lower.includes('engineering'))
    return aiResponses['ensa'];
  if (lower.includes('cpge') || lower.includes('prépa') || lower.includes('prepa') || lower.includes('classes prép'))
    return aiResponses['cpge'];
  if (lower.includes('plan') || lower.includes('programme') || lower.includes('étude') || lower.includes('semaine') || lower.includes('planning'))
    return aiResponses['plan'];
  if (lower.includes('stress') || lower.includes('anxiété') || lower.includes('peur') || lower.includes('nerveux') || lower.includes('panique'))
    return aiResponses['stress'];
  if (lower.includes('école') || lower.includes('ecole') || lower.includes('orient') || lower.includes('choisir') || lower.includes('quelle'))
    return aiResponses['école'];
  if (lower.includes('bonjour') || lower.includes('salut') || lower.includes('hello') || lower.includes('hey'))
    return "👋 Bonjour! Je suis votre mentor IA MyConcours. Je peux vous aider avec:\n\n• 📚 Préparation aux concours\n• 🏫 Orientation scolaire\n• 📋 Plans d'étude\n• 🧘 Gestion du stress\n• 🎯 Stratégies de réussite\n\nQue souhaitez-vous savoir?";
  if (lower.includes('merci') || lower.includes('thanks'))
    return "De rien! 😊 N'hésitez pas si vous avez d'autres questions. Bonne préparation! 💪";

  return `🤖 Je comprends votre question sur "${input.slice(0, 40)}..."\n\nVoici quelques sujets sur lesquels je peux vous aider:\n\n• Tapez **"médecine"** pour le concours médical\n• Tapez **"ENSA"** pour les écoles d'ingénieurs\n• Tapez **"CPGE"** pour les classes préparatoires\n• Tapez **"plan"** pour un planning d'étude\n• Tapez **"stress"** pour la gestion du stress\n• Tapez **"école"** pour l'orientation\n\n💡 Essayez l'un de ces mots-clés!`;
}

const suggestions = [
  { icon: '🏥', text: 'Préparer médecine' },
  { icon: '⚙️', text: 'Concours ENSA' },
  { icon: '📋', text: 'Plan d\'étude semaine' },
  { icon: '🧘', text: 'Gérer le stress' },
  { icon: '🏫', text: 'Quelle école choisir?' },
  { icon: '📚', text: 'CPGE info' },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>([
    { role: 'ai', text: "👋 Bienvenue sur MyConcours AI!\n\nJe suis votre mentor personnel. Je peux vous aider à:\n\n• 📚 Préparer vos concours\n• 🏫 Choisir votre école\n• 📋 Créer un plan d'étude\n• 🧘 Gérer votre stress\n\nPosez-moi une question ou cliquez sur une suggestion ci-dessous! 👇" },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => { chatRef.current && (chatRef.current.scrollTop = chatRef.current.scrollHeight); }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { role: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setTyping(true);

    setTimeout(() => {
      const aiText = findAIResponse(text);
      setMessages(prev => [...prev, { role: 'ai', text: aiText }]);
      setTyping(false);
    }, 800 + Math.random() * 1200);
  };

  const handleKey = (e: React.KeyboardEvent) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } };

  return (
    <div style={{ minHeight: '100vh', paddingTop: 60, display: 'flex', flexDirection: 'column', background: '#f9fafb' }}>
      {/* Header */}
      <div style={{ background: '#fff', borderBottom: '1px solid #f0f0f0', padding: '12px 20px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: '#1e3a5f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Bot size={18} color="#fff" />
        </div>
        <div>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>MyConcours AI Mentor</p>
          <p style={{ fontSize: 11, color: '#22c55e', fontWeight: 600 }}>● En ligne — Réponse instantanée</p>
        </div>
      </div>

      {/* Messages */}
      <div ref={chatRef} style={{ flex: 1, overflowY: 'auto', padding: 20, maxWidth: 700, width: '100%', margin: '0 auto' }}>
        {messages.map((m, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            style={{ display: 'flex', gap: 10, marginBottom: 16, flexDirection: m.role === 'user' ? 'row-reverse' : 'row' }}>
            <div style={{
              width: 32, height: 32, borderRadius: 10, flexShrink: 0,
              background: m.role === 'ai' ? '#1e3a5f' : '#f7941d',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {m.role === 'ai' ? <Bot size={16} color="#fff" /> : <User size={16} color="#fff" />}
            </div>
            <div style={{
              maxWidth: '78%', padding: '12px 16px', borderRadius: 18, fontSize: 14, lineHeight: 1.7,
              background: m.role === 'ai' ? '#fff' : '#1e3a5f',
              color: m.role === 'ai' ? '#333' : '#fff',
              border: m.role === 'ai' ? '1px solid #eee' : 'none',
              boxShadow: m.role === 'ai' ? '0 1px 4px rgba(0,0,0,0.04)' : 'none',
              whiteSpace: 'pre-line',
            }}>
              {m.text.split('**').map((part, k) =>
                k % 2 === 1 ? <strong key={k} style={{ color: m.role === 'ai' ? '#1e3a5f' : '#ffd700' }}>{part}</strong> : <span key={k}>{part}</span>
              )}
            </div>
          </motion.div>
        ))}

        {typing && (
          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            <div style={{ width: 32, height: 32, borderRadius: 10, background: '#1e3a5f', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bot size={16} color="#fff" />
            </div>
            <div style={{ padding: '12px 16px', borderRadius: 18, background: '#fff', border: '1px solid #eee' }}>
              <div style={{ display: 'flex', gap: 5 }}>
                {[0,1,2].map(d => (
                  <motion.span key={d} style={{ width: 7, height: 7, borderRadius: '50%', background: '#ccc' }}
                    animate={{ y: [0, -6, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Suggestions (only show at start) */}
        {messages.length <= 1 && (
          <motion.div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 8, marginTop: 8 }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            {suggestions.map(s => (
              <motion.button key={s.text} onClick={() => sendMessage(s.text)}
                style={{
                  padding: '10px 14px', borderRadius: 12, border: '1px solid #e5e7eb', background: '#fff',
                  cursor: 'pointer', textAlign: 'left', display: 'flex', alignItems: 'center', gap: 8,
                  fontSize: 13, fontWeight: 500, color: '#555',
                }}
                whileHover={{ background: '#e8f0fe', borderColor: '#1e3a5f' }}>
                <span style={{ fontSize: 16 }}>{s.icon}</span> {s.text}
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div style={{ background: '#fff', borderTop: '1px solid #f0f0f0', padding: '12px 20px' }}>
        <div style={{ maxWidth: 700, margin: '0 auto', display: 'flex', gap: 10 }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={handleKey}
            placeholder="Posez une question sur les concours, écoles, orientation..."
            style={{
              flex: 1, padding: '12px 16px', borderRadius: 14, border: '2px solid #f0f0f0',
              fontSize: 14, outline: 'none', background: '#fafafa',
            }} />
          <motion.button onClick={() => sendMessage(input)}
            style={{
              padding: '12px 20px', borderRadius: 14, border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg, #1e3a5f, #2d5a8e)', color: '#fff',
            }}
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Send size={18} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
