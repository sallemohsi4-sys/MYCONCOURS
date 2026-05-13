import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft, RotateCcw, Compass, Star, GraduationCap, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';
import { quizQuestions, calculateResults, type OrientationProfile } from '../data/orientationQuiz';

const categoryLabels: Record<string, string> = {
  personality: '🧠 Personnalité',
  interests: '🎯 Intérêts',
  skills: '🏆 Compétences',
  values: '🔥 Valeurs',
  workstyle: '📝 Style de travail',
};

export default function OrientationPage() {
  const [started, setStarted] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const question = quizQuestions[currentQ];
  const progress = ((currentQ + (answers[question?.id] !== undefined ? 1 : 0)) / quizQuestions.length) * 100;

  const results = useMemo(() => {
    if (!showResults) return [];
    return calculateResults(answers);
  }, [showResults, answers]);

  const handleAnswer = (optIndex: number) => {
    const newAnswers = { ...answers, [question.id]: optIndex };
    setAnswers(newAnswers);
    setTimeout(() => {
      if (currentQ < quizQuestions.length - 1) {
        setCurrentQ(currentQ + 1);
      } else {
        setShowResults(true);
      }
    }, 400);
  };

  const restart = () => {
    setStarted(false);
    setCurrentQ(0);
    setAnswers({});
    setShowResults(false);
  };

  // ── Intro Screen ──
  if (!started) {
    return (
      <div style={{ minHeight: '100vh', background: '#fff', paddingTop: 80 }}>
        <div style={{ maxWidth: 700, margin: '0 auto', padding: '60px 20px', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 18px', borderRadius: 50, background: '#e8f0fe', color: '#1e3a5f', fontSize: 13, fontWeight: 700 }}>
              <Compass size={14} /> Test d'Orientation IA
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }}
            style={{ width: 100, height: 100, borderRadius: 28, background: 'linear-gradient(135deg, #1e3a5f, #2d5a8e)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '32px auto', boxShadow: '0 12px 40px rgba(30,58,95,0.25)' }}>
            <Compass size={44} color="#fff" />
          </motion.div>

          <motion.h1 style={{ fontSize: 'clamp(28px, 5vw, 44px)', fontWeight: 900, lineHeight: 1.15, marginBottom: 16 }} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            Découvrez votre{' '}<span className="gradient-text-orange">orientation</span><br />idéale
          </motion.h1>

          <motion.p style={{ fontSize: 16, color: '#666', maxWidth: 480, margin: '0 auto 32px', lineHeight: 1.7 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            Répondez à <strong>15 questions</strong> sur votre personnalité, vos intérêts et vos compétences. Notre IA analysera vos réponses pour vous recommander les meilleures filières et écoles.
          </motion.p>

          <motion.div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 12, maxWidth: 500, margin: '0 auto 40px' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            {[
              { icon: '🧠', text: 'Personnalité' },
              { icon: '🎯', text: 'Intérêts' },
              { icon: '🏆', text: 'Compétences' },
              { icon: '🔥', text: 'Valeurs' },
            ].map(f => (
              <div key={f.text} style={{ padding: '14px 10px', borderRadius: 14, background: '#f8f9fa', border: '1px solid #f0f0f0', textAlign: 'center' }}>
                <div style={{ fontSize: 24 }}>{f.icon}</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: '#555', marginTop: 4 }}>{f.text}</div>
              </div>
            ))}
          </motion.div>

          <motion.button onClick={() => setStarted(true)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '14px 36px', borderRadius: 14, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg, #1e3a5f, #2d5a8e)', color: '#fff', fontSize: 16, fontWeight: 700, boxShadow: '0 4px 20px rgba(30,58,95,0.3)' }}
            whileHover={{ scale: 1.04, boxShadow: '0 6px 28px rgba(30,58,95,0.4)' }} whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Sparkles size={18} /> Commencer le Test <ChevronRight size={16} />
          </motion.button>

          <motion.p style={{ fontSize: 12, color: '#aaa', marginTop: 16 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            ⏱ Durée estimée : 3-5 minutes · 100% gratuit
          </motion.p>
        </div>
      </div>
    );
  }

  // ── Results Screen ──
  if (showResults && results.length > 0) {
    const top = results[0];
    return (
      <div style={{ minHeight: '100vh', background: '#fff', paddingTop: 80 }}>
        <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 20px' }}>
          <motion.div style={{ textAlign: 'center', marginBottom: 40 }} initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 18px', borderRadius: 50, background: top.bgColor, color: top.color, fontSize: 13, fontWeight: 700 }}>
              <Star size={14} /> Résultat de votre Orientation
            </span>
          </motion.div>

          {/* Top Profile Card */}
          <motion.div style={{ background: '#fff', borderRadius: 24, border: '2px solid ' + top.color, padding: 32, textAlign: 'center', marginBottom: 24, boxShadow: '0 8px 40px rgba(0,0,0,0.08)', position: 'relative', overflow: 'hidden' }}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.1 }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 6, background: `linear-gradient(90deg, ${top.color}, ${top.color}88)` }} />
            <div style={{ fontSize: 56, marginBottom: 8 }}>{top.emoji}</div>
            <h2 style={{ fontSize: 28, fontWeight: 900, color: '#1a1a2e', marginBottom: 4 }}>{top.title}</h2>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 16px', borderRadius: 50, background: top.bgColor, color: top.color, fontSize: 15, fontWeight: 800, marginBottom: 12 }}>
              {top.matchPercentage}% de compatibilité
            </div>
            <p style={{ fontSize: 15, color: '#666', lineHeight: 1.7, maxWidth: 500, margin: '0 auto 20px' }}>{top.description}</p>

            {/* Strengths */}
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
              {top.strengths.map(s => (
                <span key={s} style={{ padding: '5px 14px', borderRadius: 50, background: top.bgColor, color: top.color, fontSize: 12, fontWeight: 600 }}>{s}</span>
              ))}
            </div>

            {/* Careers */}
            <h4 style={{ fontSize: 13, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>Carrières recommandées</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
              {top.careers.map(c => (
                <span key={c} style={{ padding: '6px 14px', borderRadius: 10, background: '#f8f9fa', border: '1px solid #eee', fontSize: 13, fontWeight: 600, color: '#444' }}>{c}</span>
              ))}
            </div>

            {/* Schools */}
            <h4 style={{ fontSize: 13, fontWeight: 700, color: '#999', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 10 }}>
              <GraduationCap size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} /> Écoles recommandées
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, maxWidth: 360, margin: '0 auto' }}>
              {top.recommendedSchools.map((s, i) => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 16px', borderRadius: 12, background: i === 0 ? top.bgColor : '#f8f9fa', border: i === 0 ? `1px solid ${top.color}33` : '1px solid #eee' }}>
                  <span style={{ fontSize: 13, fontWeight: 800, color: top.color }}>#{i + 1}</span>
                  <span style={{ fontSize: 14, fontWeight: 600, color: '#333' }}>{s}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Other Profiles */}
          <motion.h3 style={{ fontSize: 16, fontWeight: 700, color: '#1a1a2e', marginBottom: 12 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            Autres profils compatibles
          </motion.h3>
          <div style={{ display: 'grid', gap: 10, marginBottom: 32 }}>
            {results.slice(1).map((r, i) => (
              <motion.div key={r.type}
                style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 18px', borderRadius: 16, background: '#fff', border: '1px solid #f0f0f0', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}
                initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 + i * 0.05 }}>
                <span style={{ fontSize: 28 }}>{r.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#1a1a2e' }}>{r.title}</div>
                  <div style={{ fontSize: 12, color: '#888' }}>{r.careers.slice(0, 3).join(' · ')}</div>
                </div>
                <div style={{ position: 'relative', width: 48, height: 48 }}>
                  <svg width={48} height={48} viewBox="0 0 48 48">
                    <circle cx={24} cy={24} r={20} fill="none" stroke="#f0f0f0" strokeWidth={4} />
                    <circle cx={24} cy={24} r={20} fill="none" stroke={r.color} strokeWidth={4}
                      strokeDasharray={`${(r.matchPercentage ?? 0) * 1.256} 125.6`}
                      strokeLinecap="round" transform="rotate(-90 24 24)" />
                  </svg>
                  <span style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: r.color }}>{r.matchPercentage}%</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Actions */}
          <motion.div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            <motion.button onClick={restart}
              style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px', borderRadius: 12, border: '2px solid #1e3a5f', background: 'transparent', color: '#1e3a5f', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
              whileHover={{ scale: 1.03, background: '#e8f0fe' }} whileTap={{ scale: 0.97 }}>
              <RotateCcw size={16} /> Refaire le test
            </motion.button>
            <Link to="/schools" style={{ textDecoration: 'none' }}>
              <motion.button
                style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 24px', borderRadius: 12, border: 'none', background: 'linear-gradient(135deg, #1e3a5f, #2d5a8e)', color: '#fff', fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 4px 16px rgba(30,58,95,0.3)' }}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <GraduationCap size={16} /> Explorer les Écoles <ArrowRight size={14} />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  // ── Quiz Screen ──
  return (
    <div style={{ minHeight: '100vh', background: '#fff', paddingTop: 80 }}>
      <div style={{ maxWidth: 640, margin: '0 auto', padding: '30px 20px' }}>
        {/* Progress Bar */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#1e3a5f' }}>
              {categoryLabels[question.category]}
            </span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#999' }}>
              {currentQ + 1} / {quizQuestions.length}
            </span>
          </div>
          <div style={{ height: 6, borderRadius: 3, background: '#f0f0f0', overflow: 'hidden' }}>
            <motion.div style={{ height: '100%', borderRadius: 3, background: 'linear-gradient(90deg, #1e3a5f, #2d5a8e)' }}
              animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
          </div>
          {/* Step dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 12 }}>
            {quizQuestions.map((_, i) => (
              <div key={i} style={{
                width: i === currentQ ? 20 : 8, height: 8, borderRadius: 4, transition: 'all 0.3s',
                background: answers[quizQuestions[i].id] !== undefined ? '#1e3a5f' : i === currentQ ? '#f7941d' : '#e0e0e0',
              }} />
            ))}
          </div>
        </div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div key={question.id}
            initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3 }}>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>{question.emoji}</div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: '#1a1a2e', lineHeight: 1.3 }}>{question.question}</h2>
            </div>

            {/* Options */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {question.options.map((opt, i) => {
                const isSelected = answers[question.id] === i;
                return (
                  <motion.button key={i} onClick={() => handleAnswer(i)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 14, padding: '16px 20px', borderRadius: 16, border: isSelected ? '2px solid #1e3a5f' : '2px solid #f0f0f0',
                      background: isSelected ? '#e8f0fe' : '#fff', cursor: 'pointer', textAlign: 'left', fontSize: 15, fontWeight: 600,
                      color: isSelected ? '#1e3a5f' : '#444', transition: 'all 0.2s', boxShadow: isSelected ? '0 4px 16px rgba(30,58,95,0.12)' : '0 1px 4px rgba(0,0,0,0.04)',
                    }}
                    whileHover={{ scale: 1.01, borderColor: '#1e3a5f', boxShadow: '0 4px 16px rgba(30,58,95,0.1)' }}
                    whileTap={{ scale: 0.98 }}>
                    <span style={{
                      width: 32, height: 32, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                      background: isSelected ? '#1e3a5f' : '#f8f9fa', color: isSelected ? '#fff' : '#999', fontSize: 13, fontWeight: 800,
                    }}>
                      {isSelected ? <CheckCircle size={16} /> : String.fromCharCode(65 + i)}
                    </span>
                    {opt.text}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 32 }}>
          <motion.button onClick={() => setCurrentQ(Math.max(0, currentQ - 1))} disabled={currentQ === 0}
            style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 10, border: '1px solid #e0e0e0', background: '#fff', color: currentQ === 0 ? '#ccc' : '#666', fontSize: 13, fontWeight: 600, cursor: currentQ === 0 ? 'not-allowed' : 'pointer' }}
            whileHover={currentQ > 0 ? { scale: 1.03 } : {}} whileTap={currentQ > 0 ? { scale: 0.97 } : {}}>
            <ChevronLeft size={16} /> Précédent
          </motion.button>
          {answers[question.id] !== undefined && currentQ < quizQuestions.length - 1 && (
            <motion.button onClick={() => setCurrentQ(currentQ + 1)}
              style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 20px', borderRadius: 10, border: 'none', background: 'linear-gradient(135deg, #1e3a5f, #2d5a8e)', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              Suivant <ChevronRight size={16} />
            </motion.button>
          )}
        </div>
      </div>
    </div>
  );
}
