import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';

const links = [
  { label: 'Accueil', href: '/' },
  { label: 'Concours', href: '/training' },
  { label: 'Orientation', href: '/orientation' },
  { label: 'Écoles', href: '/schools' },
  { label: 'Premium', href: '/premium' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <>
      <motion.nav
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
          background: scrolled ? 'rgba(255,255,255,0.97)' : 'rgba(255,255,255,0.9)',
          backdropFilter: 'blur(12px)',
          borderBottom: scrolled ? '1px solid #f0f0f0' : '1px solid transparent',
          boxShadow: scrolled ? '0 1px 10px rgba(0,0,0,0.05)' : 'none',
          transition: 'all 0.3s',
        }}
        initial={{ y: -80 }} animate={{ y: 0 }} transition={{ duration: 0.4 }}
      >
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 20px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <img src="/images/logo.png" alt="" style={{ height: 32 }} onError={(e) => { (e.target as HTMLImageElement).style.display='none'; }} />
            <span style={{ fontSize: 18, fontWeight: 800, color: '#1a1a2e' }}>
              My<span style={{ color: '#f7941d' }}>Concours</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="hidden md:flex">
            {links.map(l => (
              <Link key={l.href} to={l.href} style={{
                padding: '6px 16px', borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: 'none',
                transition: 'all 0.2s',
                background: loc.pathname === l.href ? '#1e3a5f' : 'transparent',
                color: loc.pathname === l.href ? '#fff' : '#666',
              }}>
                {l.label}
              </Link>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Link to="/dashboard" className="hidden md:block" style={{ textDecoration: 'none' }}>
              <motion.button
                style={{
                  display: 'flex', alignItems: 'center', gap: 6, padding: '8px 18px',
                  borderRadius: 10, border: 'none', cursor: 'pointer',
                  background: 'linear-gradient(135deg, #1e3a5f, #2d5a8e)',
                  color: '#fff', fontSize: 13, fontWeight: 700,
                  boxShadow: '0 2px 10px rgba(30,58,95,0.3)',
                }}
                whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              >
                <Zap size={14} /> Dashboard
              </motion.button>
            </Link>
            <button className="md:hidden" onClick={() => setOpen(!open)} style={{ padding: 8, background: 'none', border: 'none', cursor: 'pointer' }}>
              {open ? <X size={22} color="#333" /> : <Menu size={22} color="#333" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile */}
      <AnimatePresence>
        {open && (
          <motion.div style={{ position: 'fixed', inset: 0, zIndex: 40 }} className="md:hidden"
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.15)' }} onClick={() => setOpen(false)} />
            <motion.div style={{ position: 'absolute', top: 60, left: 0, right: 0, background: '#fff', padding: 16, borderBottom: '1px solid #eee', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
              initial={{ y: -10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }}>
              {links.map(l => (
                <Link key={l.href} to={l.href} onClick={() => setOpen(false)}
                  style={{ display: 'block', padding: '12px 16px', borderRadius: 10, color: '#333', fontWeight: 600, fontSize: 14, textDecoration: 'none' }}>
                  {l.label}
                </Link>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
