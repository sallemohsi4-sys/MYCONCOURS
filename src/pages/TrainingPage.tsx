import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, CheckCircle, XCircle, Brain, Zap, ChevronRight, ArrowLeft, Trophy } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { concoursModules, sampleQuestions } from '../data/concours';
import { rankColors } from '../utils/gamification';

export default function TrainingPage() {
  const [searchParams] = useSearchParams();
  const cId = searchParams.get('concours');
  const [phase, setPhase] = useState<'select'|'exam'|'results'>('select');
  const [modId, setModId] = useState(cId || '');
  const [qi, setQi] = useState(0);
  const [answers, setAnswers] = useState<Record<number,number>>({});
  const [timer, setTimer] = useState(0);
  const [showExp, setShowExp] = useState(false);

  const qs = sampleQuestions.filter(q => modId ? q.concoursId === modId : true).slice(0, 5);
  const start = useCallback((id: string) => { setModId(id); setPhase('exam'); setQi(0); setAnswers({}); setTimer(300); setShowExp(false); }, []);

  useEffect(() => {
    if (phase !== 'exam' || timer <= 0) return;
    const id = setInterval(() => setTimer(t => { if (t <= 1) { setPhase('results'); return 0; } return t-1; }), 1000);
    return () => clearInterval(id);
  }, [phase, timer]);

  const answer = (i: number) => { if (answers[qi] !== undefined) return; setAnswers(p => ({...p,[qi]:i})); setShowExp(true); };
  const next = () => { setShowExp(false); if (qi < qs.length-1) setQi(qi+1); else setPhase('results'); };
  const score = Object.entries(answers).filter(([k,v]) => qs[parseInt(k)]?.correctAnswer === v).length;
  const fmt = (s: number) => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;

  // ─── SELECT ───
  if (phase === 'select') return (
    <div style={{ minHeight:'100vh', paddingTop:74, paddingBottom:40, background:'#f9fafb' }}>
      <div style={{ maxWidth:1000, margin:'0 auto', padding:'0 20px' }}>
        <motion.div initial={{ opacity:0,y:15 }} animate={{ opacity:1,y:0 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:4 }}>
            <Zap size={28} color="#1e3a5f" />
            <h1 style={{ fontSize:28, fontWeight:900 }}>Mode <span className="gradient-text">Entraînement</span></h1>
          </div>
          <p style={{ fontSize:14, color:'#999', marginBottom:24 }}>Sélectionnez un concours pour commencer la simulation.</p>
        </motion.div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:14 }}>
          {concoursModules.map((m, i) => (
            <motion.div key={m.id} initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.06 }}>
              <motion.button onClick={() => start(m.id)} style={{
                width:'100%', textAlign:'left', background:'#fff', borderRadius:16, padding:20, border:'1px solid #f0f0f0',
                boxShadow:'0 2px 8px rgba(0,0,0,0.04)', cursor:'pointer',
              }} whileHover={{ y:-4, boxShadow:'0 8px 25px rgba(0,0,0,0.08)' }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
                  <span style={{ fontSize:28 }}>{m.icon}</span>
                  <span style={{ fontSize:11, fontWeight:700, padding:'4px 10px', borderRadius:8, color:rankColors[m.difficulty], background:`${rankColors[m.difficulty]}12` }}>Rang {m.difficulty}</span>
                </div>
                <h3 style={{ fontSize:16, fontWeight:700, color:'#1a1a2e', marginBottom:4 }}>{m.name}</h3>
                <p style={{ fontSize:11, color:'#999', marginBottom:10 }}>{m.subjects.join(' · ')}</p>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
                  <span style={{ fontSize:11, color:'#aaa' }}>{m.timeLimit} min · {m.totalQuestions} questions</span>
                  <span style={{ fontSize:12, fontWeight:700, color:'#1e3a5f', display:'flex', alignItems:'center', gap:4 }}>COMMENCER <ChevronRight size={14} /></span>
                </div>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );

  // ─── EXAM ───
  if (phase === 'exam' && qs.length > 0) {
    const q = qs[qi]; const done = answers[qi] !== undefined; const ok = answers[qi] === q.correctAnswer;
    return (
      <div style={{ minHeight:'100vh', paddingTop:74, paddingBottom:40, background:'#f9fafb' }}>
        <div style={{ maxWidth:650, margin:'0 auto', padding:'0 20px' }}>
          {/* Top bar */}
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <button onClick={() => setPhase('select')} style={{ display:'flex', alignItems:'center', gap:4, fontSize:13, color:'#888', background:'none', border:'none', cursor:'pointer' }}>
              <ArrowLeft size={14} /> Quitter
            </button>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <div style={{ width:100, height:4, borderRadius:4, background:'#e5e7eb', overflow:'hidden' }}>
                <div style={{ height:'100%', borderRadius:4, background:'#1e3a5f', width:`${((qi+1)/qs.length)*100}%`, transition:'width 0.3s' }} />
              </div>
              <span style={{ fontSize:12, fontWeight:700, color:'#888' }}>{qi+1}/{qs.length}</span>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:4 }}>
              <Timer size={14} color="#1e3a5f" />
              <span style={{ fontFamily:'JetBrains Mono', fontSize:14, fontWeight:700, color: timer < 60 ? '#ef4444' : '#1e3a5f' }}>{fmt(timer)}</span>
            </div>
          </div>

          <motion.div key={qi} style={{ background:'#fff', borderRadius:18, overflow:'hidden', border:'1px solid #e5e7eb', boxShadow:'0 4px 25px rgba(0,0,0,0.08)' }}
            initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'10px 18px', background:'#1e3a5f', color:'#fff', fontSize:12, fontWeight:700 }}>
              <div style={{ display:'flex', alignItems:'center', gap:6 }}><Brain size={14} /> {q.subject.toUpperCase()}</div>
              <span>Rang {q.difficulty} · {q.points} pts</span>
            </div>
            <div style={{ padding:24 }}>
              <h3 style={{ fontSize:16, fontWeight:700, color:'#1a1a2e', marginBottom:20 }}>{q.question}</h3>
              {q.options?.map((opt, idx) => {
                let bdr = '#e5e7eb', bg = '#fafafa';
                if (done) { if (idx === q.correctAnswer) { bdr='#22c55e'; bg='#f0fdf4'; } else if (idx === answers[qi]) { bdr='#ef4444'; bg='#fef2f2'; } }
                return (
                  <motion.button key={idx} onClick={() => answer(idx)} style={{
                    width:'100%', textAlign:'left', display:'flex', alignItems:'center', gap:10, padding:12, borderRadius:12,
                    border:`2px solid ${bdr}`, background:bg, cursor:done?'default':'pointer', marginBottom:8,
                  }} whileHover={!done ? { x:4 } : {}}>
                    <span style={{ width:30, height:30, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', fontSize:12, fontWeight:700, border:'1px solid #ddd', background:'#fff', flexShrink:0 }}>
                      {String.fromCharCode(65+idx)}
                    </span>
                    <span style={{ fontSize:14, fontWeight:500, color:'#333', flex:1 }}>{opt}</span>
                    {done && idx === q.correctAnswer && <CheckCircle size={16} color="#22c55e" />}
                    {done && idx === answers[qi] && idx !== q.correctAnswer && <XCircle size={16} color="#ef4444" />}
                  </motion.button>
                );
              })}
              <AnimatePresence>
                {showExp && (
                  <motion.div initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0 }}
                    style={{ marginTop:16, padding:16, borderRadius:14, background:'#e8f0fe' }}>
                    <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:6 }}>
                      <Brain size={14} color="#1e3a5f" /><span style={{ fontSize:11, fontWeight:700, color:'#1e3a5f' }}>ANALYSE IA</span>
                    </div>
                    <p style={{ fontSize:13, color:'#555', marginBottom:6 }}>{q.explanation}</p>
                    <p style={{ fontSize:13, fontWeight:700, color: ok ? '#22c55e' : '#ef4444' }}>
                      {ok ? `✓ Correct — +${q.points} XP` : `✗ Incorrect — +${Math.floor(q.points*0.1)} XP`}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
              {done && (
                <motion.button initial={{ opacity:0 }} animate={{ opacity:1 }} onClick={next}
                  style={{ width:'100%', marginTop:16, padding:14, borderRadius:14, border:'none', cursor:'pointer', color:'#fff', fontSize:14, fontWeight:700, background:'linear-gradient(135deg, #1e3a5f, #2d5a8e)' }}>
                  {qi < qs.length-1 ? 'QUESTION SUIVANTE →' : 'VOIR RÉSULTATS →'}
                </motion.button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ─── RESULTS ───
  return (
    <div style={{ minHeight:'100vh', paddingTop:74, paddingBottom:40, background:'#f9fafb', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <motion.div style={{ maxWidth:450, width:'100%', background:'#fff', borderRadius:20, padding:32, border:'1px solid #e5e7eb', boxShadow:'0 8px 35px rgba(0,0,0,0.1)', textAlign:'center', margin:'0 20px' }}
        initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}>
        <div style={{ width:56, height:56, borderRadius:16, background:'#fff4e5', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
          <Trophy size={28} color="#f7941d" />
        </div>
        <h2 style={{ fontSize:28, fontWeight:900, marginBottom:4 }}>
          {score >= qs.length*0.8 ? 'Excellent!' : score >= qs.length*0.5 ? 'Bon travail!' : 'Continuez!'}
        </h2>
        <p style={{ color:'#888', marginBottom:20 }}>Session terminée</p>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginBottom:20 }}>
          {[
            { v:`${score}/${qs.length}`, l:'Correct', c:'#1e3a5f' },
            { v:`${Math.round((score/qs.length)*100)}%`, l:'Score', c:'#8b5cf6' },
            { v:`+${score*20}`, l:'XP', c:'#f7941d' },
          ].map(s => (
            <div key={s.l} style={{ padding:14, borderRadius:12, background:'#f9fafb', textAlign:'center' }}>
              <p style={{ fontSize:22, fontWeight:900, color:s.c }}>{s.v}</p>
              <p style={{ fontSize:10, color:'#999' }}>{s.l}</p>
            </div>
          ))}
        </div>
        <div style={{ display:'flex', gap:10 }}>
          <button onClick={() => setPhase('select')} style={{ flex:1, padding:12, borderRadius:12, border:'2px solid #1e3a5f', background:'transparent', color:'#1e3a5f', fontSize:13, fontWeight:700, cursor:'pointer' }}>RÉESSAYER</button>
          <Link to="/dashboard" style={{ flex:1, textDecoration:'none' }}>
            <button style={{ width:'100%', padding:12, borderRadius:12, border:'none', background:'linear-gradient(135deg, #1e3a5f, #2d5a8e)', color:'#fff', fontSize:13, fontWeight:700, cursor:'pointer' }}>DASHBOARD</button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
