import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Target, Brain, TrendingUp, Flame, BookOpen, BarChart3, ChevronRight, Clock, Shield, MessageCircle } from 'lucide-react';
import { useUserStore } from '../stores/userStore';
import { rankColors } from '../utils/gamification';
import { dailyQuests, achievements } from '../data/concours';

function StatCard({ icon: Icon, label, value, color, suffix = '' }: any) {
  return (
    <motion.div style={{
      background: '#fff', borderRadius: 16, padding: 20, border: '1px solid #f0f0f0',
      boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
    }} whileHover={{ y: -3, boxShadow: '0 8px 25px rgba(0,0,0,0.08)' }}>
      <div style={{ width: 42, height: 42, borderRadius: 12, background: `${color}12`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
        <Icon size={20} color={color} />
      </div>
      <p style={{ fontSize: 28, fontWeight: 900, color, marginBottom: 2 }}>{value}{suffix}</p>
      <p style={{ fontSize: 12, color: '#999', fontWeight: 500 }}>{label}</p>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { user } = useUserStore();
  const { stats } = user;

  return (
    <div style={{ minHeight: '100vh', paddingTop: 74, paddingBottom: 40, background: '#f9fafb' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px' }}>

        {/* Welcome */}
        <motion.div style={{
          background: '#e8f0fe', borderLeft: '4px solid #1e3a5f', borderRadius: 12, padding: '14px 20px', marginBottom: 24,
        }} initial={{ opacity:0, y:-15 }} animate={{ opacity:1, y:0 }}>
          <p style={{ fontSize: 14, color: '#1a1a2e' }}>
            Bienvenue, <span style={{ color: '#1e3a5f', fontWeight: 700 }}>{user.name}</span> !
            Rang actuel: <span style={{ fontWeight: 700, color: rankColors[user.rank] }}>{user.rank}</span>. Vos quêtes sont prêtes.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, marginBottom: 24 }}>
          <StatCard icon={Target} label="Probabilité de Réussite" value={stats.successProbability} color="#1e3a5f" suffix="%" />
          <StatCard icon={Brain} label="Score IA" value={stats.readinessScore} color="#8b5cf6" suffix="%" />
          <StatCard icon={Flame} label="Série de jours" value={user.streak} color="#f7941d" />
          <StatCard icon={BarChart3} label="Score Moyen" value={stats.averageScore} color="#22c55e" suffix="%" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }} className="grid-dashboard">
          {/* Profile + XP */}
          <motion.div style={{ background: '#fff', borderRadius: 18, padding: 24, border: '1px solid #f0f0f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', gridColumn: 'span 2' }}
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div style={{ width: 56, height: 56, borderRadius: 16, border: `3px solid ${rankColors[user.rank]}`, color: rankColors[user.rank], display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: 22, background: `${rankColors[user.rank]}10` }}>
                {user.rank}
              </div>
              <div style={{ flex: 1 }}>
                <h2 style={{ fontSize: 20, fontWeight: 800, color: '#1a1a2e' }}>{user.name}</h2>
                <p style={{ fontSize: 12, color: '#999' }}>Niveau {user.level} · Érudit</p>
                <div style={{ marginTop: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                    <span style={{ fontSize: 11, color: '#888' }}>XP</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#1e3a5f' }}>{user.xp}/{user.xpToNextLevel}</span>
                  </div>
                  <div style={{ width: '100%', height: 8, borderRadius: 8, background: '#f3f4f6', overflow: 'hidden' }}>
                    <motion.div style={{ height: '100%', borderRadius: 8, background: '#1e3a5f' }}
                      initial={{ width: 0 }} animate={{ width: `${(user.xp/user.xpToNextLevel)*100}%` }}
                      transition={{ duration: 1.2 }} />
                  </div>
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              {[
                { v: stats.totalExams, l: 'Examens', c: '#8b5cf6' },
                { v: `${stats.totalStudyHours}h`, l: 'Heures d\'étude', c: '#f7941d' },
                { v: `${user.completedQuests}/${user.totalQuests}`, l: 'Quêtes', c: '#22c55e' },
              ].map(s => (
                <div key={s.l} style={{ textAlign: 'center', padding: 12, borderRadius: 12, background: '#f9fafb' }}>
                  <p style={{ fontSize: 18, fontWeight: 900, color: s.c }}>{s.v}</p>
                  <p style={{ fontSize: 10, color: '#999' }}>{s.l}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div style={{ background: '#fff', borderRadius: 18, padding: 20, border: '1px solid #f0f0f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
            initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.15 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: '#1a1a2e' }}>⚡ Actions Rapides</h3>
            {[
              { label: 'S\'entraîner', icon: Zap, color: '#1e3a5f', href: '/training' },
              { label: 'Examen blanc', icon: Clock, color: '#8b5cf6', href: '/training' },
              { label: 'Explorer écoles', icon: BookOpen, color: '#f7941d', href: '/schools' },
              { label: 'Chatbot IA', icon: MessageCircle, color: '#3b82f6', href: '/chat' },
            ].map(a => (
              <Link key={a.label} to={a.href} style={{ textDecoration: 'none' }}>
                <motion.div style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, marginBottom: 4, cursor: 'pointer',
                }} whileHover={{ background: '#f9fafb', x: 3 }}>
                  <div style={{ width: 34, height: 34, borderRadius: 10, background: `${a.color}10`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <a.icon size={16} color={a.color} />
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#555', flex: 1 }}>{a.label}</span>
                  <ChevronRight size={14} color="#ccc" />
                </motion.div>
              </Link>
            ))}
          </motion.div>

          {/* Subject Mastery */}
          <motion.div style={{ background: '#fff', borderRadius: 18, padding: 24, border: '1px solid #f0f0f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', gridColumn: 'span 2' }}
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 16, color: '#1a1a2e', display: 'flex', alignItems: 'center', gap: 6 }}>
              <BookOpen size={14} color="#1e3a5f" /> Maîtrise des Matières
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {stats.subjectMastery.map(s => (
                <div key={s.subject} style={{ marginBottom: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: '#555' }}>{s.subject}</span>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                      <span style={{ fontSize: 10, color: s.trend === 'up' ? '#22c55e' : s.trend === 'down' ? '#ef4444' : '#999' }}>
                        {s.trend === 'up' ? '↑' : s.trend === 'down' ? '↓' : '→'}
                      </span>
                      <span style={{ fontSize: 11, fontWeight: 800, color: rankColors[s.rank] }}>{s.rank}</span>
                    </div>
                  </div>
                  <div style={{ width: '100%', height: 6, borderRadius: 6, background: '#f3f4f6', overflow: 'hidden' }}>
                    <motion.div style={{ height: '100%', borderRadius: 6, background: rankColors[s.rank] }}
                      initial={{ width: 0 }} animate={{ width: `${s.mastery}%` }} transition={{ duration: 1, delay: 0.3 }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Daily Quests */}
          <motion.div style={{ background: '#fff', borderRadius: 18, padding: 20, border: '1px solid #f0f0f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
            initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.25 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: '#1a1a2e' }}>📜 Quêtes du Jour</h3>
            {dailyQuests.slice(0, 4).map(q => (
              <div key={q.id} style={{ padding: 12, borderRadius: 12, background: '#f9fafb', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: 16 }}>{q.icon}</span>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 12, fontWeight: 600, color: '#333' }}>{q.title}</p>
                    <p style={{ fontSize: 10, color: '#999' }}>{q.description}</p>
                  </div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: '#f7941d' }}>+{q.xpReward}</span>
                </div>
                <div style={{ width: '100%', height: 4, borderRadius: 4, background: '#e5e7eb', overflow: 'hidden' }}>
                  <div style={{ height: '100%', borderRadius: 4, background: '#f7941d', width: `${(q.progress/q.target)*100}%` }} />
                </div>
              </div>
            ))}
          </motion.div>

          {/* Weekly Chart */}
          <motion.div style={{ background: '#fff', borderRadius: 18, padding: 24, border: '1px solid #f0f0f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', gridColumn: 'span 2' }}
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 16, color: '#1a1a2e', display: 'flex', alignItems: 'center', gap: 6 }}>
              <TrendingUp size={14} color="#22c55e" /> Progression Hebdomadaire
            </h3>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 120 }}>
              {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map((d, i) => (
                <div key={d} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <motion.div style={{
                    width: '100%', borderRadius: 8,
                    background: i === 6 ? 'linear-gradient(180deg, #1e3a5f, #2d5a8e)' : '#e8f0fe',
                    height: `${stats.weeklyProgress[i]}%`,
                  }} initial={{ height: 0 }} animate={{ height: `${stats.weeklyProgress[i]}%` }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.04 }} />
                  <span style={{ fontSize: 10, fontWeight: 600, color: '#999' }}>{d}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Wellness */}
          <motion.div style={{ background: '#fff', borderRadius: 18, padding: 20, border: '1px solid #f0f0f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
            initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.35 }}>
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 14, color: '#1a1a2e', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Shield size={14} color="#22c55e" /> Bien-être
            </h3>
            {[
              { l: 'Stress', v: 100-stats.stressLevel, c: stats.stressLevel > 60 ? '#ef4444' : '#22c55e' },
              { l: 'Régularité', v: stats.consistency, c: '#8b5cf6' },
            ].map(b => (
              <div key={b.l} style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#555' }}>{b.l}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: b.c }}>{b.v}%</span>
                </div>
                <div style={{ width: '100%', height: 6, borderRadius: 6, background: '#f3f4f6', overflow: 'hidden' }}>
                  <motion.div style={{ height: '100%', borderRadius: 6, background: b.c }}
                    initial={{ width: 0 }} animate={{ width: `${b.v}%` }} transition={{ duration: 1 }} />
                </div>
              </div>
            ))}
            <div style={{ marginTop: 16 }}>
              <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: '#1a1a2e' }}>🏆 Succès</h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
                {achievements.filter(a => a.unlocked).slice(0, 3).map(a => (
                  <div key={a.id} style={{ textAlign: 'center', padding: 10, borderRadius: 10, background: '#f9fafb' }}>
                    <span style={{ fontSize: 20 }}>{a.icon}</span>
                    <p style={{ fontSize: 9, fontWeight: 600, color: '#888', marginTop: 2 }}>{a.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .grid-dashboard { grid-template-columns: 1fr !important; }
          .grid-dashboard > * { grid-column: span 1 !important; }
        }
      `}</style>
    </div>
  );
}
