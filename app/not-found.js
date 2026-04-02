'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #060e20 0%, #0b1326 50%, #0d1a2e 100%)' }}
    >
      {/* Ambient orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #65d9c7 0%, transparent 70%)', filter: 'blur(100px)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.05, 0.1, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, delay: 3 }}
        className="absolute bottom-[-10%] right-[-5%] w-[35%] h-[35%] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #ffb95f 0%, transparent 70%)', filter: 'blur(100px)' }}
      />
      {/* Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: 'linear-gradient(#65d9c7 1px, transparent 1px), linear-gradient(90deg, #65d9c7 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      <div className="text-center relative z-10 max-w-lg">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* 404 number */}
          <div className="relative mb-8">
            <div
              className="text-[10rem] md:text-[14rem] font-black tracking-tighter leading-none select-none"
              style={{
                background: 'linear-gradient(135deg, rgba(101,217,199,0.15) 0%, rgba(101,217,199,0.05) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              404
            </div>
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <span className="material-symbols-outlined text-[#65d9c7]/20" style={{ fontSize: '80px' }}>
                search_off
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h1 className="text-3xl md:text-4xl font-black tracking-tighter text-white mb-4">
              Page Not Found
            </h1>
            <p className="text-[#bcc9c5] text-lg mb-10 leading-relaxed">
              The page you&apos;re looking for doesn&apos;t exist or has been moved to another dimension.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/">
                  <button
                    className="px-8 py-4 rounded-full font-bold text-sm text-[#003731] flex items-center gap-2"
                    style={{ background: 'linear-gradient(135deg, #65d9c7, #1da292)', boxShadow: '0 8px 32px rgba(101,217,199,0.25)' }}
                  >
                    <span className="material-symbols-outlined text-sm">home</span>
                    Back to Home
                  </button>
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link href="/#contact">
                  <button
                    className="px-8 py-4 rounded-full font-bold text-sm text-[#65d9c7] border border-[#65d9c7]/30 hover:bg-[#65d9c7]/10 transition-all"
                    style={{ backdropFilter: 'blur(10px)' }}
                  >
                    Contact Me
                  </button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-16 h-px w-full"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(101,217,199,0.3), transparent)' }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 text-xs text-white/20 uppercase tracking-widest"
        >
          Shibly Hossain Studio · 404
        </motion.p>
      </div>
    </div>
  );
}
