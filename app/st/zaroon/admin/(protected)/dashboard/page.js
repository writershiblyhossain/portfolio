'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } } };

export default function DashboardPage() {
  const [projects, setProjects] = useState([]);
  const [pricing, setPricing] = useState([]);

  useEffect(() => {
    fetch('/api/projects').then(r => r.json()).then(setProjects).catch(() => {});
    fetch('/api/pricing').then(r => r.json()).then(setPricing).catch(() => {});
  }, []);

  const stats = [
    { label: 'Total Projects', value: projects.length, icon: 'layers', color: '#65d9c7', bg: 'bg-[#65d9c7]/10' },
    { label: 'Pricing Packages', value: pricing.length, icon: 'payments', color: '#ffb95f', bg: 'bg-[#ffb95f]/10' },
    { label: 'Featured Works', value: projects.filter(p => p.featured).length, icon: 'star', color: '#7bd0ff', bg: 'bg-[#7bd0ff]/10' },
  ];

  const quickActions = [
    { href: '/st/zaroon/admin/projects', icon: 'add_circle', label: 'Add New Project', color: '#65d9c7' },
    { href: '/st/zaroon/admin/pricing', icon: 'add_circle', label: 'Add Pricing Package', color: '#ffb95f' },
    { href: '/st/zaroon/admin/settings', icon: 'tune', label: 'Site Settings', color: '#7bd0ff' },
    { href: '/', icon: 'open_in_new', label: 'View Live Site', color: '#bcc9c5', target: '_blank' },
  ];

  return (
    <motion.div initial="hidden" animate="visible" variants={container}>
      {/* Header */}
      <motion.header variants={item} className="flex justify-between items-start sm:items-end mb-8 sm:mb-12 gap-4">
        <div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tighter text-[#dae2fd] leading-none mb-2">
            Performance Canvas
          </h2>
          <p className="text-[#bcc9c5] text-sm">Welcome back, Shibly. Your studio pulse is optimal.</p>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <span className="text-[10px] font-label uppercase tracking-widest text-[#65d9c7]">Live</span>
          <span className="w-2 h-2 rounded-full bg-[#65d9c7] animate-pulse" />
        </div>
      </motion.header>

      {/* Stats */}
      <motion.div variants={container} className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-10">
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            variants={item}
            whileHover={{ y: -4, scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className="bg-[#171f33] rounded-2xl p-8 relative overflow-hidden border border-[#3d4946]/10"
          >
            <div className="absolute -right-4 -top-4 opacity-5">
              <span className="material-symbols-outlined" style={{ fontSize: '120px', color: stat.color }}>{stat.icon}</span>
            </div>
            <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center mb-6`}>
              <span className="material-symbols-outlined" style={{ color: stat.color }}>{stat.icon}</span>
            </div>
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: stat.color }}>{stat.label}</p>
            <motion.h3
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-5xl font-black text-[#dae2fd] tracking-tighter"
            >
              {stat.value}
            </motion.h3>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Projects */}
        <motion.div variants={item} className="lg:col-span-2 bg-[#171f33] rounded-2xl p-8 border border-[#3d4946]/10">
          <div className="flex justify-between items-center mb-8">
            <h4 className="text-lg font-bold tracking-tight">Recent Projects</h4>
            <Link href="/st/zaroon/admin/projects"
              className="text-[#65d9c7] text-xs font-bold uppercase tracking-widest hover:text-[#83f6e3] transition-colors flex items-center gap-1">
              View All <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
          {projects.length === 0 ? (
            <div className="text-center py-12 text-[#bcc9c5]">
              <span className="material-symbols-outlined text-5xl text-[#65d9c7]/20 mb-3 block">palette</span>
              <p className="text-sm mb-4">No projects yet.</p>
              <Link href="/st/zaroon/admin/projects"
                className="text-[#65d9c7] text-xs font-bold uppercase tracking-widest hover:underline">
                Add First Project →
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {projects.slice(0, 6).map((p, i) => (
                <motion.div
                  key={p._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.06 }}
                  className="flex items-center gap-4 group p-3 rounded-xl hover:bg-[#222a3d] transition-colors cursor-pointer"
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#2d3449] flex-shrink-0 flex items-center justify-center">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                    ) : (
                      <span className="material-symbols-outlined text-[#65d9c7]/30 text-sm">image</span>
                    )}
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <h5 className="text-sm font-bold truncate group-hover:text-[#65d9c7] transition-colors">{p.title}</h5>
                    <p className="text-[10px] text-[#bcc9c5] uppercase tracking-tighter">{p.status} • {p.category}</p>
                  </div>
                  {p.featured && <span className="text-[10px] bg-[#65d9c7]/10 text-[#65d9c7] px-2 py-0.5 rounded-full uppercase tracking-widest flex-shrink-0">Featured</span>}
                  <span className="material-symbols-outlined text-[#65d9c7] text-base opacity-0 group-hover:opacity-100 transition-opacity">arrow_outward</span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={item} className="bg-[#131b2e] rounded-2xl p-8 border border-[#3d4946]/10">
          <h4 className="text-lg font-bold tracking-tight mb-6">Quick Actions</h4>
          <div className="space-y-3">
            {quickActions.map((action, i) => (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.08 }}
              >
                <Link href={action.href} target={action.target}
                  className="flex items-center gap-3 p-4 bg-[#222a3d] rounded-xl hover:bg-[#2d3449] transition-all group">
                  <span className="material-symbols-outlined" style={{ color: action.color }}>{action.icon}</span>
                  <span className="text-sm font-bold group-hover:text-[#dae2fd] transition-colors text-[#bcc9c5]">{action.label}</span>
                  <span className="material-symbols-outlined text-sm text-[#3d4946] group-hover:text-[#bcc9c5] transition-colors ml-auto">chevron_right</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
