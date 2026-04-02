'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmToast, { useConfirm, useToast, Toast } from '@/components/ConfirmToast';
import ImageUpload from '@/components/ImageUpload';

const emptyForm = { title: '', category: '', description: '', imageUrl: '', status: 'Active', featured: false };

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const { confirm, confirmState, handleResolve } = useConfirm();
  const { toast, showToast } = useToast();
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  async function load() {
    const res = await fetch('/api/projects');
    setProjects(await res.json());
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    if (editId) {
      await fetch(`/api/projects/${editId}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    } else {
      await fetch('/api/projects', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    }
    setForm(emptyForm); setEditId(null); setShowForm(false); setLoading(false);
    load();
  }

  async function handleDelete(id) {
    const ok = await confirm('This project will be permanently removed.', 'Delete Project');
    if (!ok) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    showToast('Project deleted successfully');
    load();
  }

  function handleEdit(p) {
    setForm({ title: p.title, category: p.category || '', description: p.description || '', imageUrl: p.imageUrl || '', status: p.status || 'Active', featured: p.featured || false });
    setEditId(p._id);
    setShowForm(true);
  }

  return (
    <>
      <ConfirmToast state={confirmState} onResolve={handleResolve} />
      <Toast toast={toast} />
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <header className="flex flex-wrap justify-between items-start sm:items-end mb-6 sm:mb-12 gap-4">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-[#65d9c7] uppercase">Admin Panel</span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tighter text-[#dae2fd] mt-1">Projects</h1>
          <p className="text-[#bcc9c5] text-sm mt-1">{projects.length} total projects</p>
        </div>
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => { setForm(emptyForm); setEditId(null); setShowForm(true); }}
          className="bg-[#65d9c7] text-[#003731] px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-[#83f6e3] transition-all shadow-lg shadow-[#65d9c7]/10">
          <span className="material-symbols-outlined text-sm">add</span>
          New Project
        </motion.button>
      </header>

      {/* Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => { setShowForm(false); setEditId(null); }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#131b2e] rounded-2xl p-6 sm:p-8 w-full max-w-lg border border-[#3d4946]/20 shadow-2xl max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">{editId ? 'Edit Project' : 'New Project'}</h2>
                <button onClick={() => { setShowForm(false); setEditId(null); }} className="text-[#bcc9c5] hover:text-[#dae2fd] transition-colors">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                {[
                  { label: 'Title', key: 'title', type: 'text', required: true },
                  { label: 'Category', key: 'category', type: 'text', placeholder: 'e.g. Branding, UI Design' },
                ].map(({ label, key, type, required, placeholder }) => (
                  <div key={key}>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">{label}</label>
                    <input type={type} required={required} placeholder={placeholder} value={form[key]}
                      onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                      className="w-full bg-[#222a3d] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 focus:border-[#65d9c7] outline-none text-sm placeholder:text-[#869390]/40 transition-all" />
                  </div>
                ))}
                <ImageUpload
                  label="Project Image"
                  value={form.imageUrl}
                  onChange={(url) => setForm({ ...form, imageUrl: url })}
                />
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Description</label>
                  <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full bg-[#222a3d] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 focus:border-[#65d9c7] outline-none text-sm resize-none transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Status</label>
                    <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}
                      className="w-full bg-[#222a3d] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 outline-none text-sm transition-all">
                      <option>Active</option><option>In Review</option><option>Completed</option>
                    </select>
                  </div>
                  <div className="flex items-end pb-1">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                        className="w-4 h-4 accent-[#65d9c7]" />
                      <span className="text-xs font-bold uppercase tracking-widest text-[#bcc9c5]">Featured</span>
                    </label>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => { setShowForm(false); setEditId(null); }}
                    className="flex-1 py-3 border border-[#3d4946]/30 rounded-full text-[#bcc9c5] text-sm font-bold hover:bg-[#222a3d] transition-colors">
                    Cancel
                  </button>
                  <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 bg-[#65d9c7] text-[#003731] rounded-full text-sm font-bold hover:bg-[#83f6e3] transition-all disabled:opacity-60">
                    {loading ? 'Saving...' : editId ? 'Update' : 'Create'}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* List */}
      {projects.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32 text-[#bcc9c5]">
          <span className="material-symbols-outlined text-7xl text-[#65d9c7]/20 mb-6 block">palette</span>
          <p className="mb-4">No projects yet.</p>
          <button onClick={() => setShowForm(true)} className="text-[#65d9c7] text-sm font-bold uppercase tracking-widest hover:underline">
            Add First Project →
          </button>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {projects.map((p, i) => (
            <motion.div key={p._id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group flex items-center justify-between p-4 bg-[#171f33] hover:bg-[#222a3d] rounded-2xl transition-all border border-[#3d4946]/10">
              <div className="flex items-center gap-5">
                <div className="w-16 h-12 rounded-xl bg-[#2d3449] overflow-hidden flex items-center justify-center flex-shrink-0">
                  {p.imageUrl ? (
                    <img src={p.imageUrl} alt={p.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="material-symbols-outlined text-[#65d9c7]/30 text-sm">image</span>
                  )}
                </div>
                <div>
                  <h4 className="font-bold text-[#dae2fd] flex items-center gap-2 text-sm">
                    {p.title}
                    {p.featured && <span className="text-[10px] bg-[#65d9c7]/10 text-[#65d9c7] px-2 py-0.5 rounded-full uppercase tracking-widest">Featured</span>}
                  </h4>
                  <p className="text-xs text-[#bcc9c5] mt-0.5">{p.status} • {p.category}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <motion.button whileHover={{ scale: 1.1 }} onClick={() => handleEdit(p)}
                  className="p-2.5 text-[#bcc9c5] hover:text-[#65d9c7] hover:bg-[#65d9c7]/10 rounded-xl transition-all">
                  <span className="material-symbols-outlined text-sm">edit</span>
                </motion.button>
                <motion.button whileHover={{ scale: 1.1 }} onClick={() => handleDelete(p._id)}
                  className="p-2.5 text-[#bcc9c5] hover:text-[#ffb4ab] hover:bg-[#ffb4ab]/10 rounded-xl transition-all">
                  <span className="material-symbols-outlined text-sm">delete</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
    </>
  );
}
