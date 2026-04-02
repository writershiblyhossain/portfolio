'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };

export default function SettingsAdminPage() {
  const [form, setForm] = useState({
    siteTitle: '', tagline: '', bio: '', email: '',
    instagram: '', behance: '', dribbble: '', linkedin: '',
    heroHeadline: '', heroSubtext: '', aboutText: '',
    yearsExp: '', projectsDone: '', happyClients: '',
    testimonials: [
      { name: '', role: '', text: '', avatar: '', color: '#65d9c7' },
      { name: '', role: '', text: '', avatar: '', color: '#ffb95f' },
      { name: '', role: '', text: '', avatar: '', color: '#7bd0ff' },
    ],
  });
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetch('/api/settings').then(r => r.json()).then((data) => {
      setForm(prev => ({
        ...prev,
        ...data,
        testimonials: data.testimonials?.length ? data.testimonials : prev.testimonials,
      }));
    }).catch(() => {});
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/settings', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    setLoading(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const F = ({ label, k, type = 'text', placeholder = '', span = 1 }) => (
    <div className={span === 2 ? 'md:col-span-2' : ''}>
      <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">{label}</label>
      <input type={type} placeholder={placeholder} value={form[k] || ''}
        onChange={(e) => setForm({ ...form, [k]: e.target.value })}
        className="w-full bg-[#2d3449] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 focus:border-[#65d9c7] outline-none transition-all text-sm placeholder:text-[#869390]/40" />
    </div>
  );

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      <motion.header variants={item} className="flex flex-wrap justify-between items-start sm:items-end mb-6 sm:mb-12 gap-4">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-[#7bd0ff] uppercase">Admin Panel</span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tighter text-[#dae2fd] mt-1">Site Settings</h1>
        </div>
        <div className="flex items-center gap-4">
          <AnimatePresence>
            {saved && (
              <motion.span initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}
                className="text-[#65d9c7] text-sm font-bold flex items-center gap-2">
                <span className="material-symbols-outlined text-sm">check_circle</span>
                Saved!
              </motion.span>
            )}
          </AnimatePresence>
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={handleSubmit} disabled={loading}
            className="px-8 py-3 rounded-full bg-[#65d9c7] text-[#003731] text-sm font-bold hover:bg-[#83f6e3] transition-all disabled:opacity-60">
            {loading ? 'Saving...' : 'Save Changes'}
          </motion.button>
        </div>
      </motion.header>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Branding */}
        <motion.section variants={item} className="bg-[#131b2e] p-8 rounded-2xl border border-[#3d4946]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#ffb95f]/10 rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-[#ffb95f]">auto_awesome</span>
            </div>
            <h2 className="text-xl font-bold">Branding & Identity</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <F label="Site Title" k="siteTitle" placeholder="SHIBLY HOSSAIN" />
            <F label="Tagline" k="tagline" placeholder="Visual Architect & Graphic Designer" />
            <div className="md:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Bio</label>
              <textarea rows={3} value={form.bio || ''} onChange={(e) => setForm({ ...form, bio: e.target.value })}
                className="w-full bg-[#2d3449] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 focus:border-[#65d9c7] outline-none transition-all text-sm resize-none" />
            </div>
            <F label="Email" k="email" type="email" placeholder="shibly@studio.com" />
          </div>
        </motion.section>

        {/* Hero */}
        <motion.section variants={item} className="bg-[#131b2e] p-8 rounded-2xl border border-[#3d4946]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#65d9c7]/10 rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-[#65d9c7]">title</span>
            </div>
            <h2 className="text-xl font-bold">Hero Section</h2>
          </div>
          <div className="grid grid-cols-1 gap-5">
            <F label="Hero Headline" k="heroHeadline" placeholder="CRAFTING DIGITAL ARTIFACTS." />
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Hero Subtext</label>
              <textarea rows={3} value={form.heroSubtext || ''} onChange={(e) => setForm({ ...form, heroSubtext: e.target.value })}
                className="w-full bg-[#2d3449] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 focus:border-[#65d9c7] outline-none transition-all text-sm resize-none" />
            </div>
          </div>
        </motion.section>

        {/* About */}
        <motion.section variants={item} className="bg-[#131b2e] p-8 rounded-2xl border border-[#3d4946]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#7bd0ff]/10 rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-[#7bd0ff]">person</span>
            </div>
            <h2 className="text-xl font-bold">About Section</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="md:col-span-3">
              <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">About Text</label>
              <textarea rows={4} value={form.aboutText || ''} onChange={(e) => setForm({ ...form, aboutText: e.target.value })}
                className="w-full bg-[#2d3449] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 focus:border-[#65d9c7] outline-none transition-all text-sm resize-none" />
            </div>
            <F label="Years Experience" k="yearsExp" placeholder="5+" />
            <F label="Projects Done" k="projectsDone" placeholder="120+" />
            <F label="Happy Clients" k="happyClients" placeholder="80+" />
          </div>
        </motion.section>

        {/* Social */}
        <motion.section variants={item} className="bg-[#131b2e] p-8 rounded-2xl border border-[#3d4946]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#65d9c7]/10 rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-[#65d9c7]">share</span>
            </div>
            <h2 className="text-xl font-bold">Social Links</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <F label="Instagram" k="instagram" type="url" placeholder="https://instagram.com/..." />
            <F label="Behance" k="behance" type="url" placeholder="https://behance.net/..." />
            <F label="Dribbble" k="dribbble" type="url" placeholder="https://dribbble.com/..." />
            <F label="LinkedIn" k="linkedin" type="url" placeholder="https://linkedin.com/in/..." />
          </div>
        </motion.section>

        {/* Testimonials */}
        <motion.section variants={item} className="bg-[#131b2e] p-8 rounded-2xl border border-[#3d4946]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-[#ffb95f]/10 rounded-xl flex items-center justify-center">
              <span className="material-symbols-outlined text-[#ffb95f]">format_quote</span>
            </div>
            <h2 className="text-xl font-bold">Testimonials</h2>
          </div>
          <div className="space-y-6">
            {(form.testimonials || []).map((t, i) => (
              <div key={i} className="p-5 rounded-xl border border-[#3d4946]/20 bg-[#222a3d] space-y-3">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#bcc9c5]">Client {i + 1}</span>
                  <div className="w-3 h-3 rounded-full border border-white/20" style={{ background: t.color }} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-1.5">Name</label>
                    <input type="text" value={t.name} placeholder="Client Name"
                      onChange={(e) => {
                        const ts = [...form.testimonials];
                        ts[i] = { ...ts[i], name: e.target.value };
                        setForm({ ...form, testimonials: ts });
                      }}
                      className="w-full bg-[#2d3449] border border-[#3d4946]/20 rounded-xl p-2.5 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-1.5">Role</label>
                    <input type="text" value={t.role} placeholder="CEO, Company"
                      onChange={(e) => {
                        const ts = [...form.testimonials];
                        ts[i] = { ...ts[i], role: e.target.value };
                        setForm({ ...form, testimonials: ts });
                      }}
                      className="w-full bg-[#2d3449] border border-[#3d4946]/20 rounded-xl p-2.5 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-1.5">Avatar Letter</label>
                    <input type="text" maxLength={2} value={t.avatar} placeholder="A"
                      onChange={(e) => {
                        const ts = [...form.testimonials];
                        ts[i] = { ...ts[i], avatar: e.target.value };
                        setForm({ ...form, testimonials: ts });
                      }}
                      className="w-full bg-[#2d3449] border border-[#3d4946]/20 rounded-xl p-2.5 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 outline-none text-sm" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-1.5">Accent Color</label>
                    <div className="flex gap-2">
                      {['#65d9c7','#ffb95f','#7bd0ff','#c084fc','#ff6b6b'].map(c => (
                        <button key={c} type="button"
                          onClick={() => { const ts=[...form.testimonials]; ts[i]={...ts[i],color:c}; setForm({...form,testimonials:ts}); }}
                          className="w-7 h-7 rounded-full border-2 transition-all"
                          style={{ background:c, borderColor: t.color===c ? 'white' : 'transparent' }} />
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-1.5">Quote</label>
                  <textarea rows={2} value={t.text} placeholder="What they said about your work..."
                    onChange={(e) => {
                      const ts = [...form.testimonials];
                      ts[i] = { ...ts[i], text: e.target.value };
                      setForm({ ...form, testimonials: ts });
                    }}
                    className="w-full bg-[#2d3449] border border-[#3d4946]/20 rounded-xl p-2.5 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 outline-none text-sm resize-none" />
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </form>
    </motion.div>
  );
}
