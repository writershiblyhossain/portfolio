'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const navItems = [
  { href: '/st/zaroon/admin/dashboard', icon: 'dashboard', label: 'Overview' },
  { href: '/st/zaroon/admin/projects', icon: 'palette', label: 'Projects' },
  { href: '/st/zaroon/admin/gallery', icon: 'photo_library', label: 'Gallery' },
  { href: '/st/zaroon/admin/pricing', icon: 'payments', label: 'Pricing' },
  { href: '/st/zaroon/admin/messages', icon: 'mail', label: 'Messages' },
  { href: '/st/zaroon/admin/settings', icon: 'settings', label: 'Settings' },
];

function SidebarContent({ user, pathname, onClose }) {
  return (
    <div className="flex flex-col h-full py-6">
      {/* Logo */}
      <div className="px-5 mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <motion.div animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 rounded-full bg-[#65d9c7] flex-shrink-0" />
            <h1 className="text-sm font-black text-[#65d9c7] tracking-tighter truncate">SHIBLY HOSSAIN</h1>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-white/20 ml-4">Studio Admin</p>
        </div>
        {/* Close button — mobile only */}
        {onClose && (
          <button onClick={onClose}
            className="lg:hidden w-8 h-8 flex items-center justify-center rounded-xl text-white/40 hover:text-white hover:bg-white/5 transition-all flex-shrink-0">
            <span className="material-symbols-outlined text-base">close</span>
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 px-3 overflow-y-auto">
        {navItems.map((item, i) => {
          const active = pathname === item.href;
          return (
            <motion.div key={item.href}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.05 }}>
              <Link href={item.href} onClick={onClose}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all"
                style={active ? {
                  background: 'rgba(101,217,199,0.1)',
                  color: '#65d9c7',
                  borderLeft: '2px solid #65d9c7',
                  boxShadow: 'inset 0 1px 0 rgba(101,217,199,0.1)',
                } : { color: 'rgba(255,255,255,0.4)' }}>
                <span className="material-symbols-outlined text-base flex-shrink-0">{item.icon}</span>
                <span className="truncate">{item.label}</span>
                {active && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#65d9c7] flex-shrink-0" />}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* View site */}
      <div className="px-3 mt-2">
        <Link href="/" target="_blank" onClick={onClose}>
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-white/25 hover:text-white/50 transition-colors cursor-pointer">
            <span className="material-symbols-outlined text-base flex-shrink-0">open_in_new</span>
            <span className="truncate">View Site</span>
          </div>
        </Link>
      </div>

      {/* User */}
      <div className="border-t border-white/5 pt-4 px-3 mt-2">
        <div className="flex items-center gap-3 px-4 py-3 mb-1">
          <div className="w-9 h-9 rounded-full flex items-center justify-center border border-[#65d9c7]/20 flex-shrink-0"
            style={{ background: 'rgba(101,217,199,0.08)' }}>
            <span className="material-symbols-outlined text-[#65d9c7] text-sm">person</span>
          </div>
          <div className="overflow-hidden min-w-0">
            <p className="text-xs font-bold text-white truncate">{user?.name || 'Admin'}</p>
            <p className="text-[10px] text-white/30 uppercase tracking-tighter">Design Director</p>
          </div>
        </div>
        <motion.button whileHover={{ x: 4 }}
          onClick={() => signOut({ callbackUrl: '/st/zaroon/admin/panel' })}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest text-white/25 hover:text-[#ffb4ab] transition-colors w-full hover:bg-[#ffb4ab]/5">
          <span className="material-symbols-outlined text-base flex-shrink-0">logout</span>
          <span>Logout</span>
        </motion.button>
      </div>
    </div>
  );
}

export default function AdminSidebar({ user }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  // Prevent body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const sidebarStyle = {
    background: 'rgba(6,14,32,0.92)',
    backdropFilter: 'blur(40px)',
    WebkitBackdropFilter: 'blur(40px)',
    boxShadow: '4px 0 40px rgba(0,0,0,0.5)',
  };

  return (
    <>
      {/* ── Desktop sidebar (lg+) ── */}
      <motion.aside
        initial={{ x: -280, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:flex fixed left-0 top-0 h-full w-64 z-40 flex-col border-r border-white/5"
        style={sidebarStyle}
      >
        <SidebarContent user={user} pathname={pathname} onClose={null} />
      </motion.aside>

      {/* ── Mobile top bar ── */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-4 py-3 border-b border-white/5"
        style={{ background: 'rgba(6,14,32,0.95)', backdropFilter: 'blur(40px)' }}>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#65d9c7] animate-pulse" />
          <span className="text-sm font-black text-[#65d9c7] tracking-tighter">SHIBLY HOSSAIN</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/30 uppercase tracking-widest hidden sm:block">
            {navItems.find(n => n.href === pathname)?.label || 'Admin'}
          </span>
          <button
            onClick={() => setMobileOpen(true)}
            className="w-9 h-9 flex items-center justify-center rounded-xl border border-white/10 hover:border-white/20 transition-all"
            style={{ background: 'rgba(255,255,255,0.04)' }}>
            <span className="material-symbols-outlined text-white/60 text-base">menu</span>
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 z-50 bg-black/60"
              style={{ backdropFilter: 'blur(4px)' }}
              onClick={() => setMobileOpen(false)}
            />
            {/* Drawer */}
            <motion.aside
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden fixed left-0 top-0 h-full w-72 z-50 flex flex-col border-r border-white/5"
              style={sidebarStyle}
            >
              <SidebarContent user={user} pathname={pathname} onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
