'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const links = [
  { href: '#works', label: 'Works' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar({ siteTitle }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      // track active section
      const sections = links.map(l => l.href.replace('#', ''));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 w-full z-50 transition-all duration-500"
      >
        {/* Pill container when scrolled */}
        <div className={`transition-all duration-500 ${scrolled ? 'py-3 px-4 md:px-8' : 'py-0'}`}>
          <div
            className={`max-w-7xl mx-auto transition-all duration-500 ${
              scrolled
                ? 'rounded-2xl border border-white/8 px-5 py-3'
                : 'px-6 md:px-12 py-5'
            }`}
            style={scrolled ? {
              background: 'rgba(6,14,32,0.85)',
              backdropFilter: 'blur(40px)',
              WebkitBackdropFilter: 'blur(40px)',
              boxShadow: '0 8px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)',
            } : {}}
          >
            <div className="flex justify-between items-center">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-2.5 group">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center border border-[#65d9c7]/30 group-hover:border-[#65d9c7]/60 transition-all"
                  style={{ background: 'rgba(101,217,199,0.1)' }}>
                  <span className="text-[#65d9c7] font-black text-sm leading-none">
                    {(siteTitle || 'SH').charAt(0)}
                  </span>
                </div>
                <span className="text-sm font-black tracking-tighter text-white group-hover:text-[#65d9c7] transition-colors">
                  {siteTitle || 'SHIBLY HOSSAIN'}
                </span>
              </Link>

              {/* Desktop links */}
              <div className="hidden md:flex items-center gap-1">
                {links.map(l => (
                  <a key={l.href} href={l.href}
                    className="relative px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors rounded-xl group"
                    style={{ color: active === l.href ? '#65d9c7' : 'rgba(255,255,255,0.45)' }}
                  >
                    {active === l.href && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-xl"
                        style={{ background: 'rgba(101,217,199,0.1)' }}
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    <span className="relative z-10 group-hover:text-white transition-colors">{l.label}</span>
                  </a>
                ))}
              </div>

              {/* CTA */}
              <div className="hidden md:flex items-center gap-3">
                <motion.a href="#contact" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <button className="px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-widest text-[#003731] transition-all"
                    style={{ background: 'linear-gradient(135deg,#65d9c7,#1da292)', boxShadow: '0 4px 20px rgba(101,217,199,0.25)' }}>
                    Hire Me
                  </button>
                </motion.a>
              </div>

              {/* Mobile burger */}
              <button onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-xl border border-white/10 hover:border-white/20 transition-all"
                style={{ background: 'rgba(255,255,255,0.04)' }}>
                <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }}
                  className="w-4 h-px bg-white block origin-center" />
                <motion.span animate={{ opacity: menuOpen ? 0 : 1, scaleX: menuOpen ? 0 : 1 }}
                  className="w-4 h-px bg-white block" />
                <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }}
                  className="w-4 h-px bg-white block origin-center" />
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-20 left-4 right-4 z-40 rounded-2xl border border-white/8 overflow-hidden md:hidden"
            style={{ background: 'rgba(6,14,32,0.97)', backdropFilter: 'blur(40px)', boxShadow: '0 24px 60px rgba(0,0,0,0.6)' }}
          >
            <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(101,217,199,0.4), transparent)' }} />
            <div className="p-4 space-y-1">
              {links.map((l, i) => (
                <motion.a
                  key={l.href} href={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-widest transition-all"
                  style={{
                    color: active === l.href ? '#65d9c7' : 'rgba(255,255,255,0.5)',
                    background: active === l.href ? 'rgba(101,217,199,0.08)' : 'transparent',
                  }}
                >
                  {l.label}
                  {active === l.href && <span className="w-1.5 h-1.5 rounded-full bg-[#65d9c7]" />}
                </motion.a>
              ))}
              <div className="pt-2 pb-1">
                <a href="#contact" onClick={() => setMenuOpen(false)}>
                  <button className="w-full py-3 rounded-xl font-bold text-sm text-[#003731]"
                    style={{ background: 'linear-gradient(135deg,#65d9c7,#1da292)' }}>
                    Hire Me
                  </button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
