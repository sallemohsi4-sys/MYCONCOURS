import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, GraduationCap, ChevronRight, Star, Users, Award, TrendingUp, Brain, BookOpen } from 'lucide-react';

export default function HeroSection() {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', background: '#fff', paddingTop: 60 }}>
      {/* Decorative circles */}
      <div style={{ position: 'absolute', top: -100, right: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(247,148,29,0.08), transparent)' }} />
      <div style={{ position: 'absolute', bottom: -100, left: -100, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(30,58,95,0.08), transparent)' }} />

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 20px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Badge */}
        <motion.div initial={{ opacity:0, y:-15 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 18px', borderRadius: 50, background: '#e8f0fe', color: '#1e3a5f', fontSize: 13, fontWeight: 700 }}>
            <Zap size={14} /> 🇲🇦 Plateforme IA pour Étudiants Marocains
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1 style={{ fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 900, lineHeight: 1.1, marginTop: 24 }}
          initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }}>
          Préparez vos{' '}
          <span className="gradient-text">concours</span>
          <br />
          avec l'<span className="gradient-text-orange">IA</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p style={{ fontSize: 17, color: '#666', maxWidth: 520, margin: '20px auto 0', lineHeight: 1.7 }}
          initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}>
          Simulations réalistes, corrections intelligentes, coaching personnalisé et un système de progression gamifié pour maximiser vos chances de réussite.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 32, flexWrap: 'wrap' }}
          initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }}>
          <Link to="/training" style={{ textDecoration: 'none' }}>
            <motion.button style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 14, border: 'none', cursor: 'pointer',
              background: 'linear-gradient(135deg, #1e3a5f, #2d5a8e)', color: '#fff', fontSize: 15, fontWeight: 700,
              boxShadow: '0 4px 20px rgba(30,58,95,0.3)',
            }} whileHover={{ scale: 1.04, boxShadow: '0 6px 25px rgba(30,58,95,0.4)' }} whileTap={{ scale: 0.97 }}>
              <Zap size={18} /> Commencer l'Entraînement <ChevronRight size={16} />
            </motion.button>
          </Link>
          <Link to="/schools" style={{ textDecoration: 'none' }}>
            <motion.button style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 14, cursor: 'pointer',
              background: 'transparent', border: '2px solid #1e3a5f', color: '#1e3a5f', fontSize: 15, fontWeight: 700,
            }} whileHover={{ scale: 1.04, background: '#e8f0fe' }} whileTap={{ scale: 0.97 }}>
              <GraduationCap size={18} /> Explorer les Écoles
            </motion.button>
          </Link>
          <Link to="/orientation" style={{ textDecoration: 'none' }}>
            <motion.button style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '14px 28px', borderRadius: 14, cursor: 'pointer',
              background: 'transparent', border: '2px solid #f7941d', color: '#f7941d', fontSize: 15, fontWeight: 700,
            }} whileHover={{ scale: 1.04, background: '#fff4e5' }} whileTap={{ scale: 0.97 }}>
              🧭 Test d'Orientation
            </motion.button>
          </Link>
        </motion.div>

        {/* Stats Row */}
        <motion.div style={{ display: 'flex', justifyContent: 'center', gap: 40, marginTop: 48, flexWrap: 'wrap' }}
          initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6 }}>
          {[
            { icon: Users, val: '14,850+', label: 'Étudiants Actifs', color: '#1e3a5f' },
            { icon: Award, val: '87%', label: 'Taux de Réussite', color: '#22c55e' },
            { icon: Star, val: '50K+', label: 'Questions IA', color: '#f7941d' },
            { icon: BookOpen, val: '20+', label: 'Écoles Couvertes', color: '#8b5cf6' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <s.icon size={20} style={{ color: s.color, margin: '0 auto 4px' }} />
              <p style={{ fontSize: 22, fontWeight: 900, color: s.color }}>{s.val}</p>
              <p style={{ fontSize: 11, color: '#999', fontWeight: 500 }}>{s.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Feature Cards Row */}
        <motion.div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginTop: 48 }}
          initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.7 }}>
          {[
            { icon: Brain, title: 'IA Intelligente', desc: 'Corrections et analyses en temps réel', color: '#1e3a5f', bg: '#e8f0fe' },
            { icon: TrendingUp, title: 'Progression', desc: 'Système RPG avec rangs et XP', color: '#f7941d', bg: '#fff4e5' },
            { icon: GraduationCap, title: 'Orientation', desc: 'Guide personnalisé pour chaque école', color: '#22c55e', bg: '#f0fdf4' },
          ].map(f => (
            <motion.div key={f.title}
              style={{ background: '#fff', borderRadius: 16, padding: 24, border: '1px solid #f0f0f0', textAlign: 'center',
                boxShadow: '0 2px 12px rgba(0,0,0,0.04)', cursor: 'default' }}
              whileHover={{ y: -6, boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, background: f.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                <f.icon size={22} style={{ color: f.color }} />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a2e', marginBottom: 4 }}>{f.title}</h3>
              <p style={{ fontSize: 13, color: '#888' }}>{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
