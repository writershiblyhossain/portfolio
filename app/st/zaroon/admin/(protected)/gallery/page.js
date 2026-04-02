'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmToast, { useConfirm, useToast, Toast } from '@/components/ConfirmToast';
import ImageUpload from '@/components/ImageUpload';

const emptyForm = { imageUrl: '', caption: '', order: 0 };

export default function GalleryAdminPage() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState(null);
  const { confirm, confirmState, handleResolve } = useConfirm();
  const { toast, showToast } = useToast();

  async function load() {
    const res = await fetch('/api/gallery');
    setItems(await res.json());
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.imageUrl) return;
    setLoading(true);
    if (editId) {
      await fetch(`/api/gallery/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    } else {
      await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
    }
    setForm(emptyForm);
    setEditId(null);
    setShowForm(false);
    setLoading(false);
    load();
  }

  async function handleDelete(id) {
    const ok = await confirm('This image will be permanently removed from the gallery.', 'Delete Image');
    if (!ok) return;
    await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
    showToast('Image deleted successfully');
    load();
  }

  function handleEdit(item) {
    setForm({ imageUrl: item.imageUrl, caption: item.caption || '', order: item.order || 0 });
    setEditId(item._id);
    setShowForm(true);
  }

  function closeForm() { setShowForm(false); setEditId(null); }

  return (
    <>
    <ConfirmToast state={confirmState} onResolve={handleResolve} />
    <Toast toast={toast} />
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <header className="flex flex-wrap justify-between items-start sm:items-end mb-6 sm:mb-12 gap-4">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-[#65d9c7] uppercase">Admin Panel</span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tighter text-[#dae2fd] mt-1">Gallery</h1>
          <p className="text-[#bcc9c5] text-sm mt-1">{items.length} images</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          onClick={() => { setForm(emptyForm); setEditId(null); setShowForm(true); }}
          className="bg-[#65d9c7] text-[#003731] px-6 py-3 rounded-full font-bold text-sm flex items-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-[#65d9c7]/10"
        >
          <span className="material-symbols-outlined text-sm">add_photo_alternate</span>
          Add Image
        </motion.button>
      </header>

      {/* Form Modal */}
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
              className="bg-[#131b2e] rounded-2xl p-8 w-full max-w-lg border border-[#3d4946]/20 shadow-2xl"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">{editId ? 'Edit Image' : 'Add Image'}</h2>
                <button onClick={closeForm} className="text-[#bcc9c5] hover:text-[#dae2fd]">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <ImageUpload
                  label="Image"
                  value={form.imageUrl}
                  onChange={(url) => setForm({ ...form, imageUrl: url })}
                  aspect="video"
                />

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Caption (optional)</label>
                  <input
                    type="text" placeholder="Short description..." value={form.caption}
                    onChange={(e) => setForm({ ...form, caption: e.target.value })}
                    className="w-full bg-[#222a3d] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 outline-none text-sm transition-all placeholder:text-[#869390]/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">Display Order</label>
                  <input
                    type="number" min="0" value={form.order}
                    onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                    className="w-full bg-[#222a3d] border border-[#3d4946]/20 rounded-xl p-3 text-[#dae2fd] focus:ring-2 focus:ring-[#65d9c7]/50 outline-none text-sm transition-all"
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={closeForm}
                    className="flex-1 py-3 border border-[#3d4946]/30 rounded-full text-[#bcc9c5] text-sm font-bold hover:bg-[#222a3d] transition-colors">
                    Cancel
                  </button>
                  <motion.button type="submit" disabled={loading}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="flex-1 py-3 bg-[#65d9c7] text-[#003731] rounded-full text-sm font-bold hover:brightness-110 transition-all disabled:opacity-60">
                    {loading ? 'Saving...' : editId ? 'Update' : 'Add'}
                  </motion.button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setPreview(null)}
            className="fixed inset-0 bg-black/90 backdrop-blur-xl z-50 flex items-center justify-center p-6"
          >
            <motion.img
              initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              src={preview} alt="preview"
              className="max-w-full max-h-full rounded-2xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <button onClick={() => setPreview(null)}
              className="absolute top-6 right-6 text-white/60 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-all">
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Grid */}
      {items.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32 text-[#bcc9c5]">
          <span className="material-symbols-outlined text-7xl text-[#65d9c7]/20 mb-6 block">photo_library</span>
          <p className="mb-4">No images yet.</p>
          <button onClick={() => setShowForm(true)} className="text-[#65d9c7] text-sm font-bold uppercase tracking-widest hover:underline">
            Add First Image →
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item, i) => (
            <motion.div key={item._id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04 }}
              className="group relative aspect-square rounded-2xl overflow-hidden border border-[#3d4946]/10 bg-[#222a3d] cursor-pointer"
              onClick={() => setPreview(item.imageUrl)}
            >
              <img src={item.imageUrl} alt={item.caption || ''} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />

              {/* Overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-between p-3"
                style={{ background: 'linear-gradient(to top, rgba(6,14,32,0.9) 0%, transparent 50%)' }}>
                {/* Actions top-right */}
                <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
                  <button onClick={() => handleEdit(item)}
                    className="p-1.5 bg-black/40 backdrop-blur-sm text-[#bcc9c5] hover:text-[#65d9c7] rounded-lg transition-all">
                    <span className="material-symbols-outlined text-sm">edit</span>
                  </button>
                  <button onClick={() => handleDelete(item._id)}
                    className="p-1.5 bg-black/40 backdrop-blur-sm text-[#bcc9c5] hover:text-[#ffb4ab] rounded-lg transition-all">
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
                {/* Caption bottom */}
                {item.caption && (
                  <p className="text-xs text-white font-medium truncate">{item.caption}</p>
                )}
              </div>

              {/* Order badge */}
              <div className="absolute top-2 left-2 text-[10px] font-bold bg-black/50 backdrop-blur-sm text-white/60 px-2 py-0.5 rounded-full">
                #{item.order ?? i}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
    </>
  );
}
