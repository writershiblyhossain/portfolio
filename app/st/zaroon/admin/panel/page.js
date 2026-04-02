'use client';
import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await signIn('credentials', {
        username,
        password,
        redirect: false,
      });

      if (res?.ok && !res?.error) {
        router.push('/st/zaroon/admin/dashboard');
        router.refresh();
      } else {
        setError('Invalid credentials. Access denied.');
      }
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #060e20 0%, #0b1326 50%, #0d1a2e 100%)' }}>

      {/* Animated glass orbs */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.06, 0.14, 0.06], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[-20%] left-[-10%] w-[55%] h-[55%] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #65d9c7 0%, transparent 70%)', filter: 'blur(80px)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.04, 0.1, 0.04], x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        className="absolute bottom-[-15%] right-[-5%] w-[45%] h-[45%] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ffb95f 0%, transparent 70%)', filter: 'blur(80px)' }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(#65d9c7 1px, transparent 1px), linear-gradient(90deg, #65d9c7 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-[#65d9c7] animate-pulse" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#65d9c7] font-bold">Secure Gateway</span>
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-white">SHIBLY HOSSAIN</h1>
          <p className="text-sm text-[#bcc9c5] mt-1">Studio Admin Panel</p>
        </motion.div>

        {/* Glass card */}
        <div className="rounded-2xl p-8 shadow-2xl border border-white/10"
          style={{
            background: 'rgba(255,255,255,0.04)',
            backdropFilter: 'blur(40px)',
            WebkitBackdropFilter: 'blur(40px)',
            boxShadow: '0 25px 50px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)',
          }}>

          <div className="flex items-center justify-center w-14 h-14 rounded-2xl mx-auto mb-8 border border-[#65d9c7]/20"
            style={{ background: 'rgba(101,217,199,0.08)', backdropFilter: 'blur(10px)' }}>
            <span className="material-symbols-outlined text-[#65d9c7] text-2xl">lock</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
                autoComplete="username"
                className="w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-white/20 border border-white/10 focus:border-[#65d9c7]/50 focus:ring-2 focus:ring-[#65d9c7]/20"
                style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)' }}
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  autoComplete="current-password"
                  className="w-full rounded-xl px-4 py-3.5 pr-12 text-sm text-white outline-none transition-all placeholder:text-white/20 border border-white/10 focus:border-[#65d9c7]/50 focus:ring-2 focus:ring-[#65d9c7]/20"
                  style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)' }}
                />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-white/30 hover:text-[#65d9c7] transition-colors">
                  <span className="material-symbols-outlined text-sm">{showPass ? 'visibility' : 'visibility_off'}</span>
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8, height: 0 }}
                  animate={{ opacity: 1, y: 0, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="rounded-xl px-4 py-3 border border-[#ffb4ab]/20 flex items-center gap-2"
                  style={{ background: 'rgba(255,180,171,0.08)' }}
                >
                  <span className="material-symbols-outlined text-[#ffb4ab] text-sm">error</span>
                  <span className="text-[#ffb4ab] text-sm">{error}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-full font-bold text-sm flex items-center justify-center gap-2 group transition-all disabled:opacity-60 mt-2"
              style={{ background: 'linear-gradient(135deg, #65d9c7, #1da292)', color: '#003731', boxShadow: '0 8px 32px rgba(101,217,199,0.25)' }}
            >
              {loading ? (
                <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="material-symbols-outlined text-sm">progress_activity</motion.span>
              ) : (
                <>
                  <span>Authorize Access</span>
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </>
              )}
            </motion.button>
          </form>

          <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
            <span className="text-[10px] text-white/20 uppercase tracking-widest">v1.0.0</span>
            <div className="flex items-center gap-2 text-[10px] text-white/30 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#65d9c7] animate-pulse" />
              Encrypted
            </div>
          </div>
        </div>

        <p className="text-center text-[10px] text-white/15 tracking-widest mt-8">
          © 2024 SHIBLY HOSSAIN STUDIO · UNAUTHORIZED ACCESS IS LOGGED
        </p>
      </motion.div>
    </div>
  );
}
