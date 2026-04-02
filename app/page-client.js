'use client';
import { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import Navbar from '@/components/Navbar';
import { FadeUp, FadeIn, SlideIn, StaggerContainer, StaggerItem, ScaleIn } from '@/components/AnimatedSection';

// ── Glass card helper ──────────────────────────────────────────────────────────
function Glass({ children, className = '', hover = false, style = {} }) {
  return (
    <motion.div
      whileHover={hover ? { y: -6, scale: 1.01 } : undefined}
      transition={{ duration: 0.3 }}
      className={`rounded-2xl border border-white/10 ${className}`}
      style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        boxShadow: '0 8px 32px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)',
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}

const services = [
  { icon: 'palette', title: 'Brand Identity', desc: 'Complete visual systems — logos, color palettes, typography, and brand guidelines that define your presence.' },
  { icon: 'devices', title: 'UI/UX Design', desc: 'Intuitive digital interfaces crafted with precision, from wireframes to high-fidelity prototypes.' },
  { icon: 'motion_photos_on', title: 'Motion Graphics', desc: 'Animated brand assets, explainer videos, and dynamic visual content that captivates audiences.' },
  { icon: 'print', title: 'Print & Editorial', desc: 'Magazines, books, posters, and packaging — tactile design that commands attention.' },
  { icon: 'photo_camera', title: 'Art Direction', desc: 'Creative direction for photo shoots, campaigns, and visual storytelling at the highest level.' },
  { icon: 'web', title: 'Web Design', desc: 'Visually stunning websites that balance aesthetics with performance and user experience.' },
];

const testimonials = [
  { name: 'Aryan Kapoor', role: 'CEO, Zenith Group', text: 'Shibly transformed our brand identity completely. The attention to detail and creative vision is unmatched.', avatar: 'A', color: '#65d9c7' },
  { name: 'Mia Chen', role: 'Founder, Lumiere Studio', text: 'Working with Shibly was an absolute pleasure. She delivered beyond our expectations every single time.', avatar: 'M', color: '#ffb95f' },
  { name: 'James Okafor', role: 'Creative Director, Hyperion Labs', text: 'The motion graphics package she created for us went viral. Pure creative genius at work.', avatar: 'J', color: '#7bd0ff' },
];
const navLinks = [
  { href: '#works', label: 'Works' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
];

export default function HomePageClient() {
  const [projects, setProjects] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [pricing, setPricing] = useState([]);
  const [settings, setSettings] = useState({});
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactStatus, setContactStatus] = useState(null); // 'sending' | 'sent' | 'error'
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    fetch('/api/projects').then(r => r.json()).then(setProjects).catch(() => {});
    fetch('/api/gallery').then(r => r.json()).then(setGallery).catch(() => {});
    fetch('/api/pricing').then(r => r.json()).then(setPricing).catch(() => {});
    fetch('/api/settings').then(r => r.json()).then(setSettings).catch(() => {});
  }, []);

  const s = settings || {};
  const categories = ['All', ...new Set(projects.map(p => p.category).filter(Boolean))];
  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <div className="text-[#dae2fd] min-h-screen overflow-x-hidden"
      style={{ background: 'linear-gradient(160deg, #060e20 0%, #0b1326 40%, #0d1a2e 100%)' }}>
      <Navbar siteTitle={s.siteTitle} />

      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">

        {/* ── BG: noise texture + grid + orbs ── */}
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 -z-10 pointer-events-none">
          {/* Deep grid */}
          <div className="absolute inset-0"
            style={{ backgroundImage:'linear-gradient(rgba(101,217,199,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(101,217,199,0.04) 1px, transparent 1px)', backgroundSize:'60px 60px' }} />
          {/* Diagonal accent lines */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage:'repeating-linear-gradient(45deg, #65d9c7 0px, #65d9c7 1px, transparent 1px, transparent 60px)' }} />
          {/* Orbs */}
          <motion.div animate={{ scale:[1,1.3,1], opacity:[0.15,0.28,0.15] }} transition={{ duration:9, repeat:Infinity }}
            className="absolute top-[-15%] left-[-10%] w-[55%] h-[65%] rounded-full"
            style={{ background:'radial-gradient(circle, #65d9c7 0%, transparent 65%)', filter:'blur(90px)' }} />
          <motion.div animate={{ scale:[1,1.2,1], opacity:[0.08,0.16,0.08] }} transition={{ duration:11, repeat:Infinity, delay:2 }}
            className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[55%] rounded-full"
            style={{ background:'radial-gradient(circle, #7bd0ff 0%, transparent 65%)', filter:'blur(100px)' }} />
          <motion.div animate={{ scale:[1,1.4,1], opacity:[0.06,0.12,0.06] }} transition={{ duration:14, repeat:Infinity, delay:5 }}
            className="absolute top-[30%] right-[20%] w-[25%] h-[30%] rounded-full"
            style={{ background:'radial-gradient(circle, #ffb95f 0%, transparent 65%)', filter:'blur(80px)' }} />
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16 items-center">

            {/* ── LEFT ── */}
            <div className="relative">
              {/* Eyebrow */}
              <motion.div initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ duration:0.6, delay:0.2 }}
                className="inline-flex items-center gap-3 mb-10 px-4 py-2 rounded-full border border-[#65d9c7]/20"
                style={{ background:'rgba(101,217,199,0.06)', backdropFilter:'blur(10px)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#65d9c7] animate-pulse" />
                <span className="text-[#65d9c7] text-xs font-bold uppercase tracking-[0.25em]">
                  {s.tagline || 'Visual Architect & Graphic Designer'}
                </span>
              </motion.div>

              {/* Headline — split lines with stagger */}
              <div className="mb-8 space-y-1">
                {[
                  { text: 'CRAFTING', gradient: false },
                  { text: 'DIGITAL', gradient: true },
                  { text: 'ARTIFACTS.', gradient: false },
                ].map(({ text, gradient }, i) => (
                  <div key={text} className="overflow-hidden">
                    <motion.h1
                      initial={{ y: '110%', skewY: 4 }}
                      animate={{ y: 0, skewY: 0 }}
                      transition={{ duration: 1, delay: 0.3 + i * 0.14, ease: [0.22, 1, 0.36, 1] }}
                      className={`font-black tracking-tighter leading-[0.85] ${gradient ? 'text-transparent bg-clip-text' : 'text-white'}`}
                      style={{
                        fontSize: 'clamp(3rem, 9vw, 7.5rem)',
                        ...(gradient ? { backgroundImage:'linear-gradient(135deg, #65d9c7 0%, #7bd0ff 50%, #c084fc 100%)' } : {}),
                      }}
                    >
                      {text}
                    </motion.h1>
                  </div>
                ))}
              </div>

              {/* Subtext */}
              <motion.p initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7, delay:0.85 }}
                className="text-[#8a9bb5] text-base md:text-lg max-w-md leading-relaxed mb-10">
                {s.heroSubtext || 'An editorial-first approach to brand identity and high-end digital experiences for the next generation of cultural leaders.'}
              </motion.p>

              {/* CTAs */}
              <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.7, delay:1.0 }}
                className="flex gap-3 flex-wrap mb-14">
                <motion.a href="#works" whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}>
                  <button className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-[#003731]"
                    style={{ background:'linear-gradient(135deg, #65d9c7, #1da292)', boxShadow:'0 8px 32px rgba(101,217,199,0.3)' }}>
                    View Works
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </motion.a>
                <motion.a href="#contact" whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }}>
                  <button className="px-7 py-3.5 rounded-xl font-bold text-sm text-white border border-white/15 hover:border-white/30 hover:bg-white/5 transition-all">
                    Let&apos;s Talk
                  </button>
                </motion.a>
              </motion.div>

              {/* Stats row */}
              <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.2 }}
                className="flex gap-8 pt-8 border-t border-white/8">
                {[
                  { val: s.yearsExp || '5+', label: 'Years Exp.' },
                  { val: s.projectsDone || '120+', label: 'Projects' },
                  { val: s.happyClients || '80+', label: 'Clients' },
                ].map((stat, i) => (
                  <div key={stat.label} className="relative">
                    {i > 0 && <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-px h-8 bg-white/10" />}
                    <div className="text-2xl font-black tracking-tighter text-[#65d9c7]">{stat.val}</div>
                    <div className="text-[10px] text-[#8a9bb5] uppercase tracking-widest mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ── RIGHT — Photo card ── */}
            <motion.div
              initial={{ opacity:0, x:50, scale:0.95 }}
              animate={{ opacity:1, x:0, scale:1 }}
              transition={{ duration:1, delay:0.4, ease:[0.22,1,0.36,1] }}
              className="relative flex justify-center lg:justify-end"
            >
              {/* Outer glow ring */}
              <motion.div
                animate={{ rotate:360 }}
                transition={{ duration:25, repeat:Infinity, ease:'linear' }}
                className="absolute -inset-6 rounded-[2.5rem] opacity-20"
                style={{ background:'conic-gradient(from 0deg, #65d9c7, transparent 30%, #7bd0ff 60%, transparent 80%, #65d9c7)', filter:'blur(12px)' }}
              />

              {/* Card */}
              <div className="relative w-[320px] md:w-[380px]">
                {/* Main photo */}
                <div className="relative rounded-[2rem] overflow-hidden border border-white/12"
                  style={{
                    background:'rgba(255,255,255,0.04)',
                    boxShadow:'0 40px 100px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.1)',
                    aspectRatio:'3/4',
                  }}>
                  <img src="/profile.jpg" alt={s.siteTitle || 'Shibly Hossain'}
                    className="w-full h-full object-cover object-top"
                    onError={e => { e.target.style.display='none'; }} />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0"
                    style={{ background:'linear-gradient(to top, rgba(6,14,32,0.85) 0%, rgba(6,14,32,0.1) 40%, transparent 70%)' }} />
                  {/* Name tag */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="font-black text-white text-lg tracking-tight">{s.siteTitle || 'Shibly Hossain'}</p>
                    <p className="text-[#65d9c7] text-xs uppercase tracking-[0.2em] mt-0.5">{s.tagline || 'Graphic Designer'}</p>
                  </div>
                </div>

                {/* Floating: years badge */}
                <motion.div
                  animate={{ y:[0,-10,0] }}
                  transition={{ duration:3.5, repeat:Infinity, ease:'easeInOut' }}
                  className="absolute -bottom-6 -left-10 px-5 py-4 rounded-2xl border border-white/12"
                  style={{ background:'rgba(255,185,95,0.12)', backdropFilter:'blur(24px)', boxShadow:'0 12px 40px rgba(0,0,0,0.4)' }}
                >
                  <div className="text-3xl font-black text-[#ffb95f] leading-none">{s.yearsExp || '5+'}</div>
                  <div className="text-[10px] text-[#bcc9c5] uppercase tracking-widest mt-1">Years Exp.</div>
                </motion.div>

                {/* Floating: available badge */}
                <motion.div
                  animate={{ y:[0,8,0] }}
                  transition={{ duration:4, repeat:Infinity, ease:'easeInOut', delay:1 }}
                  className="absolute -top-5 -right-8 px-4 py-2.5 rounded-2xl border border-white/12 flex items-center gap-2"
                  style={{ background:'rgba(101,217,199,0.1)', backdropFilter:'blur(24px)' }}
                >
                  <span className="w-2 h-2 rounded-full bg-[#65d9c7] animate-pulse" />
                  <span className="text-xs font-bold text-[#65d9c7] uppercase tracking-widest">Available</span>
                </motion.div>

                {/* Floating: projects badge */}
                <motion.div
                  animate={{ y:[0,-6,0] }}
                  transition={{ duration:5, repeat:Infinity, ease:'easeInOut', delay:2 }}
                  className="absolute top-1/3 -right-12 px-4 py-3 rounded-2xl border border-white/12"
                  style={{ background:'rgba(123,208,255,0.1)', backdropFilter:'blur(24px)' }}
                >
                  <div className="text-xl font-black text-[#7bd0ff] leading-none">{s.projectsDone || '120+'}</div>
                  <div className="text-[10px] text-[#bcc9c5] uppercase tracking-widest mt-0.5">Projects</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <motion.div
            animate={{ scaleY:[1,1.4,1], opacity:[0.4,1,0.4] }}
            transition={{ repeat:Infinity, duration:1.8, ease:'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-transparent via-[#65d9c7] to-transparent"
          />
          <span className="text-[9px] text-white/25 uppercase tracking-[0.3em]">Scroll</span>
        </motion.div>
      </section>

      {/* ── MARQUEE ──────────────────────────────────────────────────────────── */}
      <div className="py-5 overflow-hidden border-y border-white/5"
        style={{ background:'rgba(255,255,255,0.02)', backdropFilter:'blur(10px)' }}>
        <motion.div animate={{ x:['0%','-50%'] }} transition={{ duration:22, repeat:Infinity, ease:'linear' }}
          className="flex gap-10 whitespace-nowrap">
          {[...Array(2)].map((_,i) => (
            <div key={i} className="flex gap-10 items-center">
              {['Brand Identity','UI/UX Design','Motion Graphics','Print Design','Art Direction','Web Design','Typography','Visual Strategy'].map(t => (
                <span key={t} className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white/30">
                  <span className="w-1 h-1 rounded-full bg-[#65d9c7]" />{t}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── ABOUT ────────────────────────────────────────────────────────────── */}
      <section id="about" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <SlideIn direction="left">
            <div className="relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/10"
                style={{ background:'rgba(255,255,255,0.03)', backdropFilter:'blur(20px)', boxShadow:'0 32px 80px rgba(0,0,0,0.5)' }}>
                <img src="/profile.jpg" alt="Shibly Hossain" className="w-full h-full object-cover object-top"
                  onError={e => { e.target.style.display='none'; }} />
                <div className="absolute bottom-0 left-0 right-0 p-6"
                  style={{ background:'linear-gradient(to top, rgba(6,14,32,0.95) 0%, transparent 100%)' }}>
                  <p className="font-black text-white text-lg">{s.siteTitle || 'Shibly Hossain'}</p>
                  <p className="text-[#65d9c7] text-xs uppercase tracking-widest">{s.tagline || 'Graphic Designer'}</p>
                </div>
              </div>
              <motion.div animate={{ y:[0,-12,0] }} transition={{ duration:3.5, repeat:Infinity, ease:'easeInOut' }}
                className="absolute -bottom-6 -right-6 px-6 py-4 rounded-2xl border border-white/15"
                style={{ background:'rgba(101,217,199,0.1)', backdropFilter:'blur(24px)', boxShadow:'0 16px 40px rgba(0,0,0,0.4)' }}>
                <div className="text-3xl font-black text-[#65d9c7]">{s.yearsExp || '5+'}</div>
                <div className="text-[10px] text-[#bcc9c5] uppercase tracking-widest">Years Exp.</div>
              </motion.div>
              <div className="absolute -top-5 -left-5 w-20 h-20 rounded-full border border-[#65d9c7]/15"
                style={{ background:'rgba(101,217,199,0.04)' }} />
            </div>
          </SlideIn>

          <SlideIn direction="right" delay={0.2}>
            <span className="text-[#65d9c7] text-xs font-bold uppercase tracking-[0.3em] block mb-4">About Me</span>
            <h2 className="text-5xl font-black tracking-tighter mb-8 leading-tight text-white">
              Designing the Future, <span className="text-transparent bg-clip-text" style={{ backgroundImage:'linear-gradient(135deg,#65d9c7,#7bd0ff)' }}>One Pixel</span> at a Time.
            </h2>
            <p className="text-[#bcc9c5] leading-relaxed mb-5">
              {s.aboutText || 'I am a graphic designer with a passion for creating visually stunning and meaningful experiences. My work spans brand identity, digital design, and motion graphics.'}
            </p>
            <p className="text-[#bcc9c5] leading-relaxed mb-10">
              Based in Bangladesh, I collaborate with clients globally to craft identities that resonate, interfaces that delight, and visuals that endure.
            </p>
            <div className="grid grid-cols-3 gap-4 mb-10 py-8 border-y border-white/10">
              {[
                { val: s.projectsDone || '120+', label: 'Projects' },
                { val: s.happyClients || '80+', label: 'Clients' },
                { val: s.yearsExp || '5+', label: 'Years' },
              ].map(stat => (
                <div key={stat.label} className="text-center p-4 rounded-2xl border border-white/10"
                  style={{ background:'rgba(255,255,255,0.03)', backdropFilter:'blur(10px)' }}>
                  <div className="text-3xl font-black text-[#65d9c7]">{stat.val}</div>
                  <div className="text-xs text-[#bcc9c5] uppercase tracking-widest mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-4 flex-wrap">
              <motion.a href="#contact" whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}>
                <button className="px-8 py-4 rounded-full font-bold text-sm text-[#003731]"
                  style={{ background:'linear-gradient(135deg,#65d9c7,#1da292)', boxShadow:'0 8px 32px rgba(101,217,199,0.25)' }}>
                  Work With Me
                </button>
              </motion.a>
              <motion.a href="#works" whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}>
                <button className="px-8 py-4 rounded-full font-bold text-sm text-[#65d9c7] border border-[#65d9c7]/30 hover:bg-[#65d9c7]/10 transition-all"
                  style={{ backdropFilter:'blur(10px)' }}>
                  View Portfolio
                </button>
              </motion.a>
            </div>
          </SlideIn>
        </div>
      </section>

      {/* ── WORKS ────────────────────────────────────────────────────────────── */}
      <section id="works" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <FadeUp>
            <span className="text-[#65d9c7] text-xs font-bold uppercase tracking-[0.3em] block mb-3">Portfolio</span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white">Selected Works</h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <motion.button key={cat} onClick={() => setActiveFilter(cat)}
                  whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}
                  className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all border"
                  style={activeFilter === cat
                    ? { background:'linear-gradient(135deg,#65d9c7,#1da292)', color:'#003731', borderColor:'transparent', boxShadow:'0 4px 20px rgba(101,217,199,0.3)' }
                    : { background:'rgba(255,255,255,0.04)', borderColor:'rgba(255,255,255,0.1)', color:'#bcc9c5', backdropFilter:'blur(10px)' }
                  }>
                  {cat}
                </motion.button>
              ))}
            </div>
          </FadeUp>
        </div>

        {projects.length === 0 ? (
          <FadeIn>
            <Glass className="text-center py-32">
              <span className="material-symbols-outlined text-7xl text-[#65d9c7]/20 mb-6 block">palette</span>
              <p className="text-[#bcc9c5] text-lg">Projects will appear here once added from the admin panel.</p>
            </Glass>
          </FadeIn>
        ) : (
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <AnimatePresence mode="wait">
              {filtered.map(p => (
                <StaggerItem key={p._id}>
                  <motion.div layout onClick={() => setSelectedProject(p)} whileHover={{ y:-8 }} transition={{ duration:0.3 }}
                    className="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer border border-white/10"
                    style={{ background:'rgba(255,255,255,0.03)' }}>
                    {p.imageUrl
                      ? <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      : <div className="w-full h-full flex items-center justify-center" style={{ background:'linear-gradient(135deg,rgba(101,217,199,0.08),rgba(13,26,46,0.9))' }}>
                          <span className="material-symbols-outlined text-7xl text-[#65d9c7]/15">image</span>
                        </div>
                    }
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6"
                      style={{ background:'linear-gradient(to top, rgba(6,14,32,0.95) 0%, rgba(6,14,32,0.3) 60%, transparent 100%)' }}>
                      <span className="text-xs font-bold tracking-widest text-[#65d9c7] uppercase mb-2">{p.category}</span>
                      <h3 className="text-xl font-bold text-white">{p.title}</h3>
                      {p.description && <p className="text-sm text-[#bcc9c5] mt-1 line-clamp-2">{p.description}</p>}
                      <div className="flex items-center gap-2 mt-3 text-[#65d9c7] text-xs font-bold">
                        <span>View Project</span>
                        <span className="material-symbols-outlined text-sm">arrow_outward</span>
                      </div>
                    </div>
                    {p.featured && (
                      <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#ffb95f]/30"
                        style={{ background:'rgba(255,185,95,0.15)', backdropFilter:'blur(10px)', color:'#ffb95f' }}>
                        Featured
                      </div>
                    )}
                  </motion.div>
                </StaggerItem>
              ))}
            </AnimatePresence>
          </StaggerContainer>
        )}
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background:'rgba(0,0,0,0.8)', backdropFilter:'blur(20px)' }}>
            <motion.div initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }} exit={{ scale:0.85, opacity:0 }}
              transition={{ duration:0.4, ease:[0.22,1,0.36,1] }}
              onClick={e => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl overflow-hidden border border-white/10"
              style={{ background:'rgba(13,26,46,0.95)', backdropFilter:'blur(40px)', boxShadow:'0 40px 80px rgba(0,0,0,0.6)' }}>
              {selectedProject.imageUrl && (
                <div className="aspect-video overflow-hidden">
                  <img src={selectedProject.imageUrl} alt={selectedProject.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-8">
                <span className="text-xs font-bold tracking-widest text-[#65d9c7] uppercase">{selectedProject.category}</span>
                <h3 className="text-3xl font-black tracking-tighter mt-2 mb-4 text-white">{selectedProject.title}</h3>
                {selectedProject.description && <p className="text-[#bcc9c5] leading-relaxed">{selectedProject.description}</p>}
                <div className="flex justify-between items-center mt-6">
                  <span className="text-xs text-[#bcc9c5] uppercase tracking-widest px-3 py-1 rounded-full border border-white/10"
                    style={{ background:'rgba(255,255,255,0.04)' }}>{selectedProject.status}</span>
                  <button onClick={() => setSelectedProject(null)}
                    className="text-[#bcc9c5] hover:text-white transition-colors p-2 rounded-xl hover:bg-white/5">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── SERVICES ─────────────────────────────────────────────────────────── */}
      <section id="services" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background:'linear-gradient(180deg, transparent 0%, rgba(101,217,199,0.03) 50%, transparent 100%)' }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeUp className="mb-20">
            <span className="text-[#65d9c7] text-xs font-bold uppercase tracking-[0.3em] block mb-3">What I Do</span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white">Services</h2>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map(svc => (
              <StaggerItem key={svc.title}>
                <motion.div whileHover={{ y:-6 }} transition={{ duration:0.3 }}
                  className="p-8 rounded-2xl border border-white/10 group cursor-default h-full"
                  style={{ background:'rgba(255,255,255,0.03)', backdropFilter:'blur(20px)', boxShadow:'0 4px 24px rgba(0,0,0,0.2)', transition:'background 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.background='rgba(101,217,199,0.06)'}
                  onMouseLeave={e => e.currentTarget.style.background='rgba(255,255,255,0.03)'}>
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-[#65d9c7]/20 group-hover:border-[#65d9c7]/40 transition-colors"
                    style={{ background:'rgba(101,217,199,0.08)' }}>
                    <span className="material-symbols-outlined text-[#65d9c7] text-2xl">{svc.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[#65d9c7] transition-colors">{svc.title}</h3>
                  <p className="text-[#bcc9c5] text-sm leading-relaxed">{svc.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────────────────────────── */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background:'linear-gradient(180deg, transparent 0%, rgba(255,185,95,0.02) 50%, transparent 100%)' }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeUp className="text-center mb-20">
            <span className="text-[#ffb95f] text-xs font-bold uppercase tracking-[0.3em] block mb-3">How I Work</span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white">My Process</h2>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { step:'01', title:'Discovery', desc:'Deep dive into your brand, goals, audience, and competitive landscape.', icon:'search', color:'#65d9c7' },
              { step:'02', title:'Strategy', desc:'Crafting a creative brief and visual direction that aligns with your vision.', icon:'lightbulb', color:'#ffb95f' },
              { step:'03', title:'Design', desc:'Iterative design process with regular check-ins and feedback loops.', icon:'draw', color:'#7bd0ff' },
              { step:'04', title:'Deliver', desc:'Final assets delivered in all required formats, ready to launch.', icon:'rocket_launch', color:'#65d9c7' },
            ].map((step, i) => (
              <StaggerItem key={step.step}>
                <div className="relative p-8 rounded-2xl border border-white/10 h-full"
                  style={{ background:'rgba(255,255,255,0.03)', backdropFilter:'blur(20px)' }}>
                  <div className="absolute top-4 right-4 text-7xl font-black leading-none opacity-[0.06]" style={{ color:step.color }}>{step.step}</div>
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border"
                    style={{ background:`rgba(${step.color === '#65d9c7' ? '101,217,199' : step.color === '#ffb95f' ? '255,185,95' : '123,208,255'},0.1)`, borderColor:`${step.color}30` }}>
                    <span className="material-symbols-outlined" style={{ color:step.color }}>{step.icon}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                  <p className="text-[#bcc9c5] text-sm leading-relaxed">{step.desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── GALLERY ──────────────────────────────────────────────────────────── */}
      {gallery.length > 0 && (
        <section id="gallery" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
          <FadeUp className="text-center mb-20">
            <span className="text-[#c084fc] text-xs font-bold uppercase tracking-[0.3em] block mb-3">Gallery</span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white mb-4">Visual Archive</h2>
            <p className="text-[#bcc9c5] max-w-xl mx-auto">A curated collection of work, process, and creative moments.</p>
          </FadeUp>

          <StaggerContainer className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {gallery.map((item, i) => (
              <StaggerItem key={item._id}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedImage(item)}
                  className="group relative break-inside-avoid rounded-2xl overflow-hidden cursor-pointer border border-white/8 mb-4"
                  style={{ background: 'rgba(255,255,255,0.03)' }}
                >
                  <img
                    src={item.imageUrl} alt={item.caption || `Gallery ${i + 1}`}
                    className="w-full h-auto block transition-transform duration-700 group-hover:scale-105"
                  />
                  {item.caption && (
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-4"
                      style={{ background: 'linear-gradient(to top, rgba(6,14,32,0.85) 0%, transparent 60%)' }}>
                      <p className="text-sm text-white font-medium">{item.caption}</p>
                    </div>
                  )}
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      )}

      {/* Gallery Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0,0,0,0.92)', backdropFilter: 'blur(24px)' }}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full"
            >
              <img
                src={selectedImage.imageUrl} alt={selectedImage.caption || ''}
                className="w-full h-auto rounded-2xl shadow-2xl object-contain max-h-[80vh]"
              />
              {selectedImage.caption && (
                <p className="text-center text-[#bcc9c5] text-sm mt-4">{selectedImage.caption}</p>
              )}
              {/* Prev / Next */}
              {gallery.length > 1 && (() => {
                const idx = gallery.findIndex(g => g._id === selectedImage._id);
                return (
                  <>
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedImage(gallery[(idx - 1 + gallery.length) % gallery.length]); }}
                      className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-14 p-3 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <span className="material-symbols-outlined text-2xl">chevron_left</span>
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); setSelectedImage(gallery[(idx + 1) % gallery.length]); }}
                      className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-14 p-3 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-all"
                    >
                      <span className="material-symbols-outlined text-2xl">chevron_right</span>
                    </button>
                  </>
                );
              })()}
            </motion.div>
            <button onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white/60 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-all">
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── PRICING ──────────────────────────────────────────────────────────── */}
      <section id="pricing" className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <FadeUp className="text-center mb-20">
          <span className="text-[#ffb95f] text-xs font-bold uppercase tracking-[0.3em] block mb-3">Investment</span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white mb-4">Pricing Packages</h2>
          <p className="text-[#bcc9c5] max-w-xl mx-auto">Tiered engagement models designed for impact at any scale.</p>
        </FadeUp>

        {pricing.length === 0 ? (
          <FadeIn>
            <Glass className="text-center py-20">
              <span className="material-symbols-outlined text-7xl text-[#ffb95f]/20 mb-6 block">payments</span>
              <p className="text-[#bcc9c5]">Pricing packages will appear here once added from the admin panel.</p>
            </Glass>
          </FadeIn>
        ) : (
          <StaggerContainer className="grid md:grid-cols-3 gap-6 items-stretch">
            {pricing.map(pkg => {
              const typeColors = { low: '#65d9c7', mid: '#ffb95f', high: '#c084fc' };
              const accent = typeColors[pkg.type] || '#ffb95f';
              const features = (pkg.features || []).map(f => typeof f === 'string' ? { text: f, enabled: true } : f);
              return (
                <StaggerItem key={pkg._id}>
                  <motion.div whileHover={{ y: pkg.recommended ? 0 : -8 }} transition={{ duration:0.3 }}
                    className="rounded-2xl p-10 flex flex-col h-full relative border"
                    style={{
                      background: pkg.recommended ? `${accent}0d` : 'rgba(255,255,255,0.03)',
                      backdropFilter:'blur(24px)',
                      borderColor: pkg.recommended ? `${accent}4d` : 'rgba(255,255,255,0.08)',
                      boxShadow: pkg.recommended ? `0 20px 60px ${accent}1a, inset 0 1px 0 ${accent}1a` : '0 8px 32px rgba(0,0,0,0.2)',
                    }}>
                    {pkg.recommended && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border"
                        style={{ background:`${accent}26`, backdropFilter:'blur(10px)', color: accent, borderColor:`${accent}4d` }}>
                        Most Popular
                      </div>
                    )}
                    <div className="mb-8">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-3">{pkg.name}</h3>
                      <div className="text-5xl font-black tracking-tighter text-white">{pkg.price}</div>
                      <div className="text-sm text-[#bcc9c5] mt-1">{pkg.period}</div>
                    </div>
                    <ul className="space-y-4 mb-10 flex-grow">
                      {features.map((f, i) => (
                        <li key={i} className={`flex items-start gap-3 text-sm ${f.enabled ? 'text-[#bcc9c5]' : 'text-[#bcc9c5]/30 line-through'}`}>
                          <span className="material-symbols-outlined text-base mt-0.5 flex-shrink-0"
                            style={{ color: f.enabled ? accent : '#3d4946' }}>
                            {f.enabled ? 'check_circle' : 'cancel'}
                          </span>
                          {f.text}
                        </li>
                      ))}
                    </ul>
                    <motion.button whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}
                      className="w-full py-4 rounded-full font-bold text-sm transition-all"
                      style={pkg.recommended
                        ? { background:`linear-gradient(135deg,${accent},${accent}cc)`, color:'#131b2e', boxShadow:`0 8px 24px ${accent}4d` }
                        : { background:`${accent}14`, color: accent, border:`1px solid ${accent}33` }
                      }>
                      Get Started
                    </motion.button>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        )}
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────────── */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background:'linear-gradient(180deg, transparent 0%, rgba(101,217,199,0.02) 50%, transparent 100%)' }} />
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <FadeUp className="text-center mb-20">
            <span className="text-[#65d9c7] text-xs font-bold uppercase tracking-[0.3em] block mb-3">Client Love</span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white">Testimonials</h2>
          </FadeUp>
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(s.testimonials?.filter(t => t.name) || testimonials).map((t, idx) => (
              <StaggerItem key={idx}>
                <motion.div whileHover={{ y:-6 }} transition={{ duration:0.3 }}
                  className="p-8 rounded-2xl border border-white/10 h-full flex flex-col"
                  style={{ background:'rgba(255,255,255,0.03)', backdropFilter:'blur(24px)', boxShadow:'0 8px 32px rgba(0,0,0,0.2)' }}>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_,j) => (
                      <span key={j} className="material-symbols-outlined text-[#ffb95f] text-sm" style={{ fontVariationSettings:"'FILL' 1" }}>star</span>
                    ))}
                  </div>
                  <p className="text-[#bcc9c5] leading-relaxed flex-grow italic text-sm">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/10">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-black text-lg border border-white/10"
                      style={{ background:`${t.color}1a`, color:t.color }}>
                      {t.avatar || t.name?.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white">{t.name}</div>
                      <div className="text-xs text-[#bcc9c5]">{t.role}</div>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────────────── */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <ScaleIn>
          <div className="relative rounded-3xl overflow-hidden p-16 text-center border border-white/10"
            style={{
              background:'linear-gradient(135deg, rgba(13,20,40,0.9) 0%, rgba(29,162,146,0.2) 50%, rgba(13,20,40,0.9) 100%)',
              backdropFilter:'blur(40px)',
              boxShadow:'0 32px 80px rgba(101,217,199,0.08), inset 0 1px 0 rgba(255,255,255,0.08)',
            }}>
            {/* Animated grid */}
            <div className="absolute inset-0 opacity-[0.04]"
              style={{ backgroundImage:'linear-gradient(#65d9c7 1px, transparent 1px), linear-gradient(90deg, #65d9c7 1px, transparent 1px)', backgroundSize:'40px 40px' }} />
            {/* Corner glows */}
            <div className="absolute top-0 left-0 w-64 h-64 rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{ background:'radial-gradient(circle, rgba(101,217,199,0.15) 0%, transparent 70%)' }} />
            <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full translate-x-1/2 translate-y-1/2"
              style={{ background:'radial-gradient(circle, rgba(255,185,95,0.12) 0%, transparent 70%)' }} />
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background:'linear-gradient(90deg, transparent, rgba(101,217,199,0.5), rgba(123,208,255,0.5), transparent)' }} />
            <div className="relative z-10">
              <motion.div
                animate={{ opacity:[0.5,1,0.5] }} transition={{ duration:3, repeat:Infinity }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#65d9c7]/20 mb-8"
                style={{ background:'rgba(101,217,199,0.08)' }}>
                <span className="w-1.5 h-1.5 rounded-full bg-[#65d9c7] animate-pulse" />
                <span className="text-[#65d9c7] text-xs font-bold uppercase tracking-widest">Limited Availability</span>
              </motion.div>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6">
                Ready to Define Your <br />
                <span className="text-transparent bg-clip-text" style={{ backgroundImage:'linear-gradient(135deg,#ffb95f,#ee9800)' }}>Legacy?</span>
              </h2>
              <p className="text-white/60 text-lg max-w-xl mx-auto mb-10">
                I accept a limited number of high-stakes projects each quarter. Let&apos;s discuss your vision.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <motion.a href="#contact" whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}>
                  <button className="px-10 py-4 rounded-full font-black text-sm text-[#003731]"
                    style={{ background:'linear-gradient(135deg,#65d9c7,#1da292)', boxShadow:'0 8px 32px rgba(101,217,199,0.3)' }}>
                    Start a Project
                  </button>
                </motion.a>
                <motion.a href="#pricing" whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}>
                  <button className="px-10 py-4 rounded-full font-bold text-sm text-white border border-white/20 hover:bg-white/8 transition-all"
                    style={{ backdropFilter:'blur(10px)' }}>
                    View Pricing
                  </button>
                </motion.a>
              </div>
            </div>
          </div>
        </ScaleIn>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-32 relative overflow-hidden">
        {/* Background glows */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-[60%]"
            style={{ background:'radial-gradient(ellipse, rgba(101,217,199,0.07) 0%, transparent 70%)', filter:'blur(40px)' }} />
          <div className="absolute top-20 right-0 w-[40%] h-[50%]"
            style={{ background:'radial-gradient(ellipse, rgba(255,185,95,0.04) 0%, transparent 70%)', filter:'blur(60px)' }} />
          <div className="absolute inset-0 opacity-[0.02]"
            style={{ backgroundImage:'linear-gradient(rgba(101,217,199,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(101,217,199,0.8) 1px, transparent 1px)', backgroundSize:'60px 60px' }} />
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <FadeUp className="text-center mb-20">
            <span className="text-[#65d9c7] text-xs font-bold uppercase tracking-[0.3em] block mb-3">Get In Touch</span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tighter text-white mb-4">
              Let&apos;s Build Something <br />
              <span className="text-transparent bg-clip-text" style={{ backgroundImage:'linear-gradient(135deg,#65d9c7,#7bd0ff,#c084fc)' }}>
                Extraordinary.
              </span>
            </h2>
            <p className="text-[#bcc9c5] max-w-lg mx-auto">
              Have a project in mind? I&apos;d love to hear about it. Drop a message and let&apos;s talk.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
            {/* Left info panel */}
            <SlideIn direction="left" className="lg:col-span-2">
              <div className="space-y-4">
                {/* Availability card */}
                <div className="p-6 rounded-2xl border border-[#65d9c7]/15 relative overflow-hidden"
                  style={{ background:'rgba(101,217,199,0.05)', backdropFilter:'blur(20px)' }}>
                  <div className="absolute top-0 right-0 w-32 h-32 rounded-full -translate-y-1/2 translate-x-1/2"
                    style={{ background:'radial-gradient(circle, rgba(101,217,199,0.15) 0%, transparent 70%)' }} />
                  <div className="flex items-center gap-3 mb-4">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#65d9c7] animate-pulse" />
                    <span className="text-xs font-bold uppercase tracking-widest text-[#65d9c7]">Currently Available</span>
                  </div>
                  <p className="text-[#bcc9c5] text-sm leading-relaxed">
                    Open to new projects and collaborations. Response time within 24 hours.
                  </p>
                </div>

                {/* Contact details */}
                {s.email && (
                  <a href={`mailto:${s.email}`}
                    className="flex items-center gap-4 p-5 rounded-2xl border border-white/8 hover:border-[#65d9c7]/20 transition-all group"
                    style={{ background:'rgba(255,255,255,0.03)', backdropFilter:'blur(10px)' }}>
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center border border-[#65d9c7]/20 group-hover:border-[#65d9c7]/40 transition-colors flex-shrink-0"
                      style={{ background:'rgba(101,217,199,0.08)' }}>
                      <span className="material-symbols-outlined text-[#65d9c7] text-sm">mail</span>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#bcc9c5]/60 uppercase tracking-widest">Email</div>
                      <div className="font-bold text-sm text-white group-hover:text-[#65d9c7] transition-colors">{s.email}</div>
                    </div>
                    <span className="material-symbols-outlined text-[#65d9c7]/30 group-hover:text-[#65d9c7] ml-auto transition-all group-hover:translate-x-1">arrow_forward</span>
                  </a>
                )}

                {/* Social links */}
                {[
                  { href:s.instagram, icon:'photo_camera', label:'Instagram', color:'#c084fc' },
                  { href:s.behance, icon:'brush', label:'Behance', color:'#7bd0ff' },
                  { href:s.dribbble, icon:'sports_basketball', label:'Dribbble', color:'#ffb95f' },
                  { href:s.linkedin, icon:'work', label:'LinkedIn', color:'#65d9c7' },
                ].filter(l => l.href && l.href !== '#' && l.href !== '').map(link => (
                  <motion.a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className="flex items-center gap-4 p-5 rounded-2xl border border-white/8 hover:border-white/15 transition-all group"
                    style={{ background:'rgba(255,255,255,0.03)', backdropFilter:'blur(10px)' }}>
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 flex-shrink-0"
                      style={{ background:`${link.color}10` }}>
                      <span className="material-symbols-outlined text-sm" style={{ color: link.color }}>{link.icon}</span>
                    </div>
                    <span className="font-bold text-sm text-[#bcc9c5] group-hover:text-white transition-colors">{link.label}</span>
                    <span className="material-symbols-outlined text-white/20 group-hover:text-white/50 ml-auto text-sm transition-all">arrow_outward</span>
                  </motion.a>
                ))}
              </div>
            </SlideIn>

            {/* Right form */}
            <SlideIn direction="right" delay={0.15} className="lg:col-span-3">
              <div className="relative rounded-3xl overflow-hidden border border-white/10"
                style={{ background:'rgba(13,20,40,0.8)', backdropFilter:'blur(40px)', boxShadow:'0 32px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)' }}>
                {/* Top accent line */}
                <div className="h-px w-full" style={{ background:'linear-gradient(90deg, transparent, #65d9c7, #7bd0ff, #c084fc, transparent)' }} />

                <div className="p-8 md:p-10">
                  <AnimatePresence mode="wait">
                    {contactStatus === 'sent' ? (
                      <motion.div key="success"
                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                        className="flex flex-col items-center justify-center py-16 text-center"
                      >
                        <motion.div
                          initial={{ scale: 0 }} animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                          className="w-20 h-20 rounded-full flex items-center justify-center mb-6 border border-[#65d9c7]/30"
                          style={{ background:'rgba(101,217,199,0.1)' }}
                        >
                          <span className="material-symbols-outlined text-[#65d9c7] text-4xl">check_circle</span>
                        </motion.div>
                        <h3 className="text-2xl font-black text-white mb-3">Message Sent!</h3>
                        <p className="text-[#bcc9c5] mb-8">Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
                        <button onClick={() => { setContactStatus(null); setContactForm({ name:'', email:'', subject:'', message:'' }); }}
                          className="text-sm text-[#65d9c7] font-bold hover:underline">
                          Send another message
                        </button>
                      </motion.div>
                    ) : (
                      <motion.form key="form"
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        onSubmit={async (e) => {
                          e.preventDefault();
                          setContactStatus('sending');
                          try {
                            const res = await fetch('/api/messages', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify(contactForm),
                            });
                            if (res.ok) setContactStatus('sent');
                            else setContactStatus('error');
                          } catch {
                            setContactStatus('error');
                          }
                        }}
                        className="space-y-5"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Name</label>
                            <input type="text" required placeholder="Your name"
                              value={contactForm.name}
                              onChange={e => setContactForm(f => ({ ...f, name: e.target.value }))}
                              className="w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-white/20 border border-white/8 focus:border-[#65d9c7]/50 focus:ring-2 focus:ring-[#65d9c7]/10"
                              style={{ background:'rgba(255,255,255,0.05)' }} />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Email</label>
                            <input type="email" required placeholder="your@email.com"
                              value={contactForm.email}
                              onChange={e => setContactForm(f => ({ ...f, email: e.target.value }))}
                              className="w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-white/20 border border-white/8 focus:border-[#65d9c7]/50 focus:ring-2 focus:ring-[#65d9c7]/10"
                              style={{ background:'rgba(255,255,255,0.05)' }} />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Subject</label>
                          <input type="text" placeholder="Project inquiry"
                            value={contactForm.subject}
                            onChange={e => setContactForm(f => ({ ...f, subject: e.target.value }))}
                            className="w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-white/20 border border-white/8 focus:border-[#65d9c7]/50 focus:ring-2 focus:ring-[#65d9c7]/10"
                            style={{ background:'rgba(255,255,255,0.05)' }} />
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Message</label>
                          <textarea rows={5} required placeholder="Tell me about your project..."
                            value={contactForm.message}
                            onChange={e => setContactForm(f => ({ ...f, message: e.target.value }))}
                            className="w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-white/20 border border-white/8 focus:border-[#65d9c7]/50 focus:ring-2 focus:ring-[#65d9c7]/10 resize-none"
                            style={{ background:'rgba(255,255,255,0.05)' }} />
                        </div>
                        {contactStatus === 'error' && (
                          <p className="text-[#ffb4ab] text-xs">Something went wrong. Please try again.</p>
                        )}
                        <motion.button type="submit"
                          disabled={contactStatus === 'sending'}
                          whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                          className="w-full py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all disabled:opacity-60"
                          style={{ background:'linear-gradient(135deg,#65d9c7,#1da292)', color:'#003731', boxShadow:'0 8px 32px rgba(101,217,199,0.25)' }}>
                          {contactStatus === 'sending' ? (
                            <>
                              <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                className="material-symbols-outlined text-sm">progress_activity</motion.span>
                              Sending...
                            </>
                          ) : (
                            <>
                              Send Message
                              <span className="material-symbols-outlined text-sm">send</span>
                            </>
                          )}
                        </motion.button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────────────────────────── */}
      <footer className="relative overflow-hidden">
        {/* BG */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0" style={{ background:'linear-gradient(180deg, rgba(6,14,32,0) 0%, rgba(4,10,22,1) 100%)' }} />
          <div className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage:'linear-gradient(rgba(101,217,199,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(101,217,199,0.8) 1px, transparent 1px)', backgroundSize:'40px 40px' }} />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70%] h-[300px]"
            style={{ background:'radial-gradient(ellipse, rgba(101,217,199,0.04) 0%, transparent 70%)' }} />
        </div>

        {/* Top border gradient */}
        <div className="h-px w-full" style={{ background:'linear-gradient(90deg, transparent, rgba(101,217,199,0.2), rgba(123,208,255,0.2), transparent)' }} />

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-20 pb-10">
          {/* Main grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
            {/* Brand col */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-[#65d9c7]/30"
                  style={{ background:'rgba(101,217,199,0.1)' }}>
                  <span className="text-[#65d9c7] font-black text-base">{(s.siteTitle || 'SH').charAt(0)}</span>
                </div>
                <span className="text-xl font-black tracking-tighter text-white">{s.siteTitle || 'SHIBLY HOSSAIN'}</span>
              </div>
              <p className="text-[#8a9bb5] text-sm leading-relaxed max-w-xs mb-8">
                {s.bio || 'Graphic designer crafting meaningful visual experiences at the intersection of art and strategy.'}
              </p>
              {/* Social icons */}
              <div className="flex gap-2">
                {[
                  { href:s.instagram, icon:'photo_camera', label:'Instagram' },
                  { href:s.behance, icon:'brush', label:'Behance' },
                  { href:s.dribbble, icon:'sports_basketball', label:'Dribbble' },
                  { href:s.linkedin, icon:'work', label:'LinkedIn' },
                  { href:s.email ? `mailto:${s.email}` : null, icon:'mail', label:'Email' },
                ].filter(l => l.href).map(link => (
                  <motion.a key={link.label} href={link.href} target={link.href?.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer"
                    whileHover={{ y:-3, scale:1.1 }}
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/8 hover:border-[#65d9c7]/30 transition-all"
                    style={{ background:'rgba(255,255,255,0.04)' }} title={link.label}>
                    <span className="material-symbols-outlined text-[#8a9bb5] hover:text-[#65d9c7] text-sm transition-colors">{link.icon}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Nav col */}
            <div className="md:col-span-3 md:col-start-7">
              <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#65d9c7] mb-6">Navigate</h4>
              <div className="space-y-3">
                {navLinks.map(l => (
                  <a key={l.href} href={l.href}
                    className="flex items-center gap-2 text-sm text-[#8a9bb5] hover:text-white transition-colors group">
                    <span className="w-0 group-hover:w-3 h-px bg-[#65d9c7] transition-all duration-300" />
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Services col */}
            <div className="md:col-span-3">
              <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-[#ffb95f] mb-6">Services</h4>
              <div className="space-y-3">
                {['Brand Identity','UI/UX Design','Motion Graphics','Print & Editorial','Art Direction','Web Design'].map(svc => (
                  <span key={svc} className="flex items-center gap-2 text-sm text-[#8a9bb5] group cursor-default">
                    <span className="w-1 h-1 rounded-full bg-[#ffb95f]/40 group-hover:bg-[#ffb95f] transition-colors" />
                    {svc}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Divider with design element */}
          <div className="relative mb-8">
            <div className="h-px bg-white/5" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-4"
              style={{ background:'rgba(4,10,22,1)' }}>
              <span className="material-symbols-outlined text-[#65d9c7]/20 text-sm">palette</span>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#8a9bb5]/40 text-xs">
              © {new Date().getFullYear()} {s.siteTitle || 'Shibly Hossain'} — Crafted with precision.
            </p>
            <div className="flex items-center gap-6">
              {['Brand Design','Motion','Typography'].map((tag, i) => (
                <span key={tag} className="text-[10px] uppercase tracking-widest text-white/15 flex items-center gap-2">
                  {i > 0 && <span className="w-1 h-1 rounded-full bg-white/10" />}
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
