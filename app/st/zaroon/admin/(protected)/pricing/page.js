'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmToast, { useConfirm, useToast, Toast } from '@/components/ConfirmToast';

const TYPES = [
  { value: 'low', label: 'Low', color: '#65d9c7' },
  { value: 'mid', label: 'Mid', color: '#ffb95f' },
  { value: 'high', label: 'High', color: '#c084fc' },
];

const emptyForm = {
  name: '',
  price: '',
  period: '/ project',
  type: 'mid',
  features: [],
  recommended: false,
  tier: 1,
};

function FeatureRow({ feature, index, onChange, onRemove }) {
  return (
    <div className="flex items-center gap-2 group">
      <button
        type="button"
        onClick={() => onChange(index, { ...feature, enabled: !feature.enabled })}
        className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
          feature.enabled ? 'bg-[#65d9c7] border-[#65d9c7]' : 'border-[#3d4946]/50 bg-transparent'
        }`}
      >
        {feature.enabled && (
          <span className="material-symbols-outlined text-[#131b2e] text-[10px]">check</span>
        )}
      </button>
      <input
        type="text"
        value={feature.text}
        onChange={(e) => onChange(index, { ...feature, text: e.target.value })}
        placeholder="Feature description..."
        className={`flex-1 bg-[#222a3d] border border-[#3d4946]/20 rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-[#ffb95f]/50 outline-none transition-all ${
          feature.enabled ? 'text-[#dae2fd]' : 'text-[#bcc9c5]/40 line-through'
        }`}
      />
      <button
        type="button"
        onClick={() => onRemove(index)}
        className="opacity-0 group-hover:opacity-100 p-1.5 text-[#ffb4ab] hover:bg-[#ffb4ab]/10 rounded-lg transition-all"
      >
        <span className="material-symbols-outlined text-sm">close</span>
      </button>
    </div>
  );
}

export default function PricingAdminPage() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const { confirm, confirmState, handleResolve } = useConfirm();
  const { toast, showToast } = useToast();

  async function load() {
    const res = await fetch('/api/pricing');
    setPackages(await res.json());
  }

  useEffect(() => { load(); }, []);

  function addFeature() {
    setForm((f) => ({ ...f, features: [...f.features, { text: '', enabled: true }] }));
  }

  function updateFeature(index, updated) {
    setForm((f) => {
      const features = [...f.features];
      features[index] = updated;
      return { ...f, features };
    });
  }

  function removeFeature(index) {
    setForm((f) => ({ ...f, features: f.features.filter((_, i) => i !== index) }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    const payload = { ...form, features: form.features.filter((f) => f.text.trim()) };
    if (editId) {
      await fetch(`/api/pricing/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } else {
      await fetch('/api/pricing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
    setLoading(false);
    load();
  }

  async function handleDelete(id) {
    const ok = await confirm('This pricing package will be permanently removed.', 'Delete Package');
    if (!ok) return;
    await fetch(`/api/pricing/${id}`, { method: 'DELETE' });
    showToast('Package deleted successfully');
    load();
  }

  function handleEdit(pkg) {
    const features = Array.isArray(pkg.features)
      ? pkg.features.map((f) => (typeof f === 'string' ? { text: f, enabled: true } : f))
      : [];
    setForm({
      name: pkg.name,
      price: pkg.price,
      period: pkg.period,
      type: pkg.type || 'mid',
      features,
      recommended: pkg.recommended,
      tier: pkg.tier || 1,
    });
    setEditId(pkg._id);
    setShowForm(true);
  }

  function closeForm() { setShowForm(false); setEditId(null); }
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6"></div>
  return (
    <>
      <ConfirmToast state={confirmState} onResolve={handleResolve} />
      <Toast toast={toast} />
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <header className="flex justify-between items-end mb-12">
          <div>
            <span className="text-xs font-bold tracking-[0.2em] text-[#ffb95f] uppercase">Admin Panel</span>
            <h1 className="text-4xl font-extrabold tracking-tighter text-[#dae2fd] mt-1">Pricing Packages</h1>
            <p className="text-[#bcc9c5] text-sm mt-1">{packages.length} packages</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => { setForm(emptyForm); setEditId(null); setShowForm(true); }}
            className="bg-[#ffb95f] text-[#472a00] px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-[#ffb95f]/10"
          >
            <span className="material-symbols-outlined text-sm">add</span>
            New Package
          </motion.button>
        </header>

        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={closeForm}
              className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[#131b2e] rounded-2xl p-8 w-full max-w-lg border border-[#3d4946]/20 shadow-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">{editId ? 'Edit Package' : 'New Package'}</h2>
                  <button onClick={closeForm} className="text-[#bcc9c5] hover:text-[#dae2fd]">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Package Type</label>
                    <div className="flex gap-2">
                      {TYPES.map((t) => (
                        <button
                          key={t.value} type="button"
                          onClick={() => setForm((f) => ({ ...f, type: t.value }))}
                          className="flex-1 py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all"
                          style={{
                            borderColor: form.type === t.value ? t.color : 'rgba(61,73,70,0.3)',
                            background: form.type === t.value ? `${t.color}18` : 'transparent',
                            color: form.type === t.value ? t.color : '#bcc9c5',
                          }}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Package Name</label>
                      <input type="text" required value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-[#222a3d] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#ffb95f]/50 outline-none text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Price</label>
                      <input type="text" required placeholder="$1,200" value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        className="w-full bg-[#222a3d] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#ffb95f]/50 outline-none text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Period</label>
                      <input type="text" value={form.period}
                        onChange={(e) => setForm({ ...form, period: e.target.value })}
                        className="w-full bg-[#222a3d] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#ffb95f]/50 outline-none text-sm transition-all" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Tier Order</label>
                      <input type="number" min="1" value={form.tier}
                        onChange={(e) => setForm({ ...form, tier: Number(e.target.value) })}
                        className="w-full bg-[#222a3d] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#ffb95f]/50 outline-none text-sm transition-all" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-[#bcc9c5]">
                        Features <span className="ml-1 text-[#3d4946]/80 font-normal normal-case tracking-normal">circle = on/off</span>
                      </label>
                      <button type="button" onClick={addFeature}
                        className="text-xs text-[#ffb95f] font-bold flex items-center gap-1 hover:brightness-110 transition-all">
                        <span className="material-symbols-outlined text-sm">add</span>Add
                      </button>
                    </div>
                    <div className="space-y-2">
                      {form.features.length === 0 && (
                        <p className="text-xs text-[#3d4946] text-center py-4 border border-dashed border-[#3d4946]/30 rounded-xl">
                          No features yet — click Add
                        </p>
                      )}
                      {form.features.map((f, i) => (
                        <FeatureRow key={i} feature={f} index={i} onChange={updateFeature} onRemove={removeFeature} />
                      ))}
                    </div>
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" checked={form.recommended}
                      onChange={(e) => setForm({ ...form, recommended: e.target.checked })}
                      className="w-4 h-4 accent-[#ffb95f]" />
                    <span className="text-xs font-bold uppercase tracking-widest text-[#bcc9c5]">Mark as Recommended</span>
                  </label>

                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={closeForm}
                      className="flex-1 py-3 border border-[#3d4946]/30 rounded-full text-[#bcc9c5] text-sm font-bold hover:bg-[#222a3d] transition-colors">
                      Cancel
                    </button>
                    <motion.button type="submit" disabled={loading}
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      className="flex-1 py-3 bg-[#ffb95f] text-[#472a00] rounded-full text-sm font-bold hover:brightness-110 transition-all disabled:opacity-60">
                      {loading ? 'Saving...' : editId ? 'Update' : 'Create'}
                    </motion.button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {packages.length === 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32 text-[#bcc9c5]">
            <span className="material-symbols-outlined text-7xl text-[#ffb95f]/20 mb-6 block">payments</span>
            <p className="mb-4">No packages yet.</p>
            <button onClick={() => setShowForm(true)} className="text-[#ffb95f] text-sm font-bold uppercase tracking-widest hover:underline">
              Add First Package →
            </button>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => {
              const t = TYPES.find((x) => x.value === pkg.type) || TYPES[1];
              const features = Array.isArray(pkg.features)
                ? pkg.features.map((f) => (typeof f === 'string' ? { text: f, enabled: true } : f))
                : [];
              return (
                <motion.div key={pkg._id}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }} whileHover={{ y: -4 }}
                  className="bg-[#222a3d] rounded-2xl p-6 relative border border-[#3d4946]/10"
                  style={{ borderTopWidth: pkg.recommended ? 2 : 1, borderTopColor: pkg.recommended ? t.color : 'rgba(61,73,70,0.1)' }}
                >
                  <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full"
                    style={{ background: `${t.color}18`, color: t.color }}>
                    {t.label}
                  </span>
                  {pkg.recommended && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest"
                      style={{ background: t.color, color: '#131b2e' }}>
                      Recommended
                    </span>
                  )}
                  <div className="mb-4 pr-12">
                    <h3 className="font-bold text-[#dae2fd] uppercase tracking-widest text-sm">{pkg.name}</h3>
                    <p className="text-2xl font-black text-[#dae2fd] mt-1 tracking-tighter">
                      {pkg.price} <span className="text-xs font-normal text-[#bcc9c5]">{pkg.period}</span>
                    </p>
                  </div>
                  <ul className="space-y-2 mt-4 mb-4">
                    {features.map((f, j) => (
                      <li key={j} className={`flex items-center gap-2 text-xs ${f.enabled ? 'text-[#bcc9c5]' : 'text-[#bcc9c5]/30 line-through'}`}>
                        <span className="material-symbols-outlined text-sm flex-shrink-0" style={{ color: f.enabled ? t.color : '#3d4946' }}>
                          {f.enabled ? 'check_circle' : 'cancel'}
                        </span>
                        {f.text}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-1 pt-3 border-t border-[#3d4946]/20">
                    <motion.button whileHover={{ scale: 1.1 }} onClick={() => handleEdit(pkg)}
                      className="p-2 text-[#bcc9c5] hover:text-[#65d9c7] hover:bg-[#65d9c7]/10 rounded-xl transition-all">
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.1 }} onClick={() => handleDelete(pkg._id)}
                      className="p-2 text-[#bcc9c5] hover:text-[#ffb4ab] hover:bg-[#ffb4ab]/10 rounded-xl transition-all">
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </motion.button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </motion.div>
    </>
  );
}
