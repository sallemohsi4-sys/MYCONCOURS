import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, GraduationCap, Star, X, Check, ExternalLink } from 'lucide-react';
import { schools } from '../data/schools';
import { School } from '../types';

const types: Record<string, { label: string; color: string; icon: string }> = {
  medicine: { label: 'Médecine', color: '#ef4444', icon: '🏥' },
  engineering: { label: 'Ingénierie', color: '#3b82f6', icon: '⚙️' },
  business: { label: 'Commerce', color: '#f97316', icon: '📊' },
  public_service: { label: 'Fonction Pub.', color: '#22c55e', icon: '🏛️' },
  architecture: { label: 'Architecture', color: '#8b5cf6', icon: '🏗️' },
  technology: { label: 'Technologie', color: '#06b6d4', icon: '💻' },
  cpge: { label: 'CPGE', color: '#eab308', icon: '📚' },
};

function Detail({ school: s, onClose }: { school: School; onClose: () => void }) {
  const t = types[s.type] || { label: s.type, color: '#888', icon: '📎' };
  return (
    <motion.div style={{ position:'fixed', inset:0, zIndex:50, display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}
      initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
      <div style={{ position:'absolute', inset:0, background:'rgba(0,0,0,0.3)', backdropFilter:'blur(4px)' }} onClick={onClose} />
      <motion.div style={{ position:'relative', width:'100%', maxWidth:600, maxHeight:'85vh', overflowY:'auto', borderRadius:20, background:'#fff', boxShadow:'0 20px 60px rgba(0,0,0,0.15)' }}
        initial={{ scale:0.9, y:30 }} animate={{ scale:1, y:0 }}>
        <div style={{ position:'sticky', top:0, display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 20px', borderBottom:'1px solid #f0f0f0', background:'rgba(255,255,255,0.97)', backdropFilter:'blur(8px)', borderRadius:'20px 20px 0 0', zIndex:1 }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <span style={{ fontSize:24 }}>{t.icon}</span>
            <div><h2 style={{ fontSize:18, fontWeight:800 }}>{s.shortName}</h2><p style={{ fontSize:11, color:'#999' }}>{s.name}</p></div>
          </div>
          <button onClick={onClose} style={{ padding:8, borderRadius:10, border:'none', background:'#f3f4f6', cursor:'pointer' }}><X size={18} color="#666" /></button>
        </div>
        <div style={{ padding:20 }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap:10, marginBottom:20 }}>
            {[
              { l:'Admission', v:`${s.admissionRate}%`, c: s.admissionRate < 10 ? '#ef4444' : '#22c55e' },
              { l:'Seuil', v:`${s.thresholdScore}/20`, c:'#f7941d' },
              { l:'Durée', v:s.duration, c:'#3b82f6' },
              { l:'AI Match', v:`${s.aiRecommendation}%`, c:'#1e3a5f' },
            ].map(x => (
              <div key={x.l} style={{ textAlign:'center', padding:12, borderRadius:12, background:'#f9fafb' }}>
                <p style={{ fontSize:16, fontWeight:900, color:x.c }}>{x.v}</p>
                <p style={{ fontSize:9, color:'#999', fontWeight:500 }}>{x.l}</p>
              </div>
            ))}
          </div>
          <p style={{ fontSize:13, color:'#666', lineHeight:1.6, marginBottom:16 }}>{s.description}</p>
          <div style={{ marginBottom:16 }}>
            <h4 style={{ fontSize:12, fontWeight:700, marginBottom:8 }}>Matières du Concours</h4>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {s.concoursSubjects.map(sub => <span key={sub} style={{ padding:'4px 12px', borderRadius:20, background:'#e8f0fe', color:'#1e3a5f', fontSize:11, fontWeight:600 }}>{sub}</span>)}
            </div>
          </div>
          <div style={{ marginBottom:16 }}>
            <h4 style={{ fontSize:12, fontWeight:700, marginBottom:8 }}>Débouchés</h4>
            {s.careers.map(c => <p key={c} style={{ fontSize:12, color:'#666', display:'flex', alignItems:'center', gap:6, marginBottom:4 }}><Check size={12} color="#22c55e" /> {c}</p>)}
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:16, fontSize:13, color:'#666' }}>
            <p><strong>Ville:</strong> {s.city}</p>
            <p><strong>Frais:</strong> {s.tuition}</p>
            <p><strong>Salaire:</strong> {s.salaryRange}</p>
          </div>
          <div style={{ marginBottom:16 }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
              <span style={{ fontSize:12, fontWeight:600, color:'#555' }}>Score IA</span>
              <span style={{ fontSize:12, fontWeight:700, color:'#1e3a5f' }}>{s.aiRecommendation}%</span>
            </div>
            <div style={{ width:'100%', height:8, borderRadius:8, background:'#f3f4f6', overflow:'hidden' }}>
              <div style={{ height:'100%', borderRadius:8, background:'#1e3a5f', width:`${s.aiRecommendation}%` }} />
            </div>
          </div>
          <a href={s.website} target="_blank" rel="noopener noreferrer" style={{
            display:'flex', alignItems:'center', justifyContent:'center', gap:6, width:'100%', padding:12, borderRadius:12,
            border:'2px solid #1e3a5f', color:'#1e3a5f', fontSize:13, fontWeight:700, textDecoration:'none',
          }}><ExternalLink size={14} /> Visiter le Site Web</a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function SchoolsPage() {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [selected, setSelected] = useState<School | null>(null);
  const [sort, setSort] = useState<'ranking' | 'admissionRate' | 'aiRecommendation'>('ranking');

  const filtered = schools
    .filter(s => (!typeFilter || s.type === typeFilter) &&
      (!search || s.name.toLowerCase().includes(search.toLowerCase()) || s.shortName.toLowerCase().includes(search.toLowerCase()) || s.city.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => sort === 'admissionRate' ? a.admissionRate - b.admissionRate : sort === 'aiRecommendation' ? b.aiRecommendation - a.aiRecommendation : a.ranking - b.ranking);

  return (
    <div style={{ minHeight: '100vh', paddingTop: 74, paddingBottom: 40, background: '#f9fafb' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px' }}>
        <motion.div initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
            <GraduationCap size={28} color="#f7941d" />
            <h1 style={{ fontSize: 28, fontWeight: 900, color: '#1a1a2e' }}>
              Base de Données <span className="gradient-text-orange">Écoles</span>
            </h1>
          </div>
          <p style={{ fontSize: 14, color: '#999', marginBottom: 20 }}>{schools.length} écoles et instituts marocains — recommandations IA</p>
        </motion.div>

        {/* Search + Sort */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#aaa' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Rechercher par nom, ville..."
              style={{ width: '100%', padding: '10px 14px 10px 38px', borderRadius: 12, border: '2px solid #f0f0f0', fontSize: 13, outline: 'none', background: '#fff' }} />
          </div>
          <select value={sort} onChange={e => setSort(e.target.value as any)}
            style={{ padding: '10px 14px', borderRadius: 12, border: '2px solid #f0f0f0', fontSize: 13, background: '#fff', color: '#555', outline: 'none' }}>
            <option value="ranking">Classement</option>
            <option value="admissionRate">Taux d'admission</option>
            <option value="aiRecommendation">Recommandation IA</option>
          </select>
        </div>

        {/* Type Filters */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
          <button onClick={() => setTypeFilter(null)} style={{
            padding: '7px 16px', borderRadius: 10, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer',
            background: !typeFilter ? '#1e3a5f' : '#fff', color: !typeFilter ? '#fff' : '#888',
            border: !typeFilter ? 'none' : '1px solid #e5e7eb',
          }}>Tous</button>
          {Object.entries(types).map(([k, v]) => (
            <button key={k} onClick={() => setTypeFilter(typeFilter === k ? null : k)} style={{
              padding: '7px 16px', borderRadius: 10, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer',
              background: typeFilter === k ? v.color : '#fff', color: typeFilter === k ? '#fff' : '#888',
              border: typeFilter === k ? 'none' : '1px solid #e5e7eb',
            }}>{v.icon} {v.label}</button>
          ))}
        </div>

        {/* Cards Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 14 }}>
          {filtered.map((s, i) => {
            const t = types[s.type] || { label: s.type, color: '#888', icon: '📎' };
            return (
              <motion.div key={s.id} initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }}
                transition={{ delay: Math.min(i * 0.04, 0.3) }}>
                <motion.button onClick={() => setSelected(s)} style={{
                  width: '100%', textAlign: 'left', background: '#fff', borderRadius: 16, padding: 18, border: '1px solid #f0f0f0',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)', cursor: 'pointer',
                }} whileHover={{ y: -4, boxShadow: '0 8px 25px rgba(0,0,0,0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ fontSize: 16 }}>{t.icon}</span>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: '2px 8px', borderRadius: 6, background: `${t.color}10`, color: t.color }}>{t.label}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 12, fontWeight: 700, color: '#22c55e' }}>
                      <Star size={12} /> {s.aiRecommendation}%
                    </div>
                  </div>
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: '#1a1a2e', marginBottom: 2 }}>{s.shortName}</h3>
                  <p style={{ fontSize: 11, color: '#aaa', marginBottom: 10, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.name}</p>
                  <div style={{ display: 'flex', gap: 12, fontSize: 10, color: '#aaa' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 3 }}><MapPin size={10} /> {s.city}</span>
                    <span>Admission {s.admissionRate}%</span>
                    <span>Seuil {s.thresholdScore}/20</span>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
        {filtered.length === 0 && <p style={{ textAlign: 'center', padding: 60, color: '#999' }}>Aucune école ne correspond.</p>}
      </div>
      <AnimatePresence>{selected && <Detail school={selected} onClose={() => setSelected(null)} />}</AnimatePresence>
    </div>
  );
}
