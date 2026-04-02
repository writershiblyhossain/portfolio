'use client';
import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const IMGBB_KEY = '4205d6b75852e988c88b55e3962a895f';

export default function ImageUpload({ value, onChange, label = 'Image', aspect = 'video' }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  async function uploadFile(file) {
    if (!file) return;
    if (!file.type.startsWith('image/')) { setError('Only image files allowed.'); return; }
    if (file.size > 10 * 1024 * 1024) { setError('Max file size is 10MB.'); return; }

    setError('');
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('image', file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (data.success) {
        onChange(data.data.url);
      } else {
        setError('Upload failed. Try again.');
      }
    } catch {
      setError('Upload failed. Check your connection.');
    } finally {
      setUploading(false);
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    uploadFile(file);
  }

  const aspectClass = aspect === 'square' ? 'aspect-square' : aspect === '3/4' ? 'aspect-[3/4]' : 'aspect-video';

  return (
    <div>
      {label && <label className="block text-xs font-bold uppercase tracking-widest text-[#bcc9c5] mb-2">{label}</label>}

      <div
        className={`relative rounded-xl border-2 border-dashed transition-all cursor-pointer overflow-hidden ${
          dragOver ? 'border-[#65d9c7] bg-[#65d9c7]/5' : 'border-[#3d4946]/40 hover:border-[#65d9c7]/40'
        } ${aspectClass}`}
        onClick={() => !uploading && inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        {/* Preview */}
        {value && !uploading && (
          <img src={value} alt="preview" className="absolute inset-0 w-full h-full object-cover" />
        )}

        {/* Overlay */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center gap-2 transition-all ${
          value && !uploading ? 'opacity-0 hover:opacity-100 bg-black/60' : 'opacity-100 bg-[#222a3d]'
        }`}>
          {uploading ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-8 h-8 rounded-full border-2 border-[#65d9c7]/20 border-t-[#65d9c7]"
              />
              <span className="text-xs text-[#bcc9c5]">Uploading...</span>
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-[#65d9c7]/60 text-3xl">
                {value ? 'edit' : 'add_photo_alternate'}
              </span>
              <span className="text-xs text-[#bcc9c5]/60 text-center px-4">
                {value ? 'Click to replace' : 'Click or drag & drop'}
              </span>
              {!value && <span className="text-[10px] text-[#3d4946]">PNG, JPG, WEBP · max 10MB</span>}
            </>
          )}
        </div>

        {/* Remove button */}
        {value && !uploading && (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); onChange(''); }}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 flex items-center justify-center text-white/70 hover:text-white hover:bg-black/80 transition-all z-10"
          >
            <span className="material-symbols-outlined text-sm">close</span>
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => uploadFile(e.target.files[0])}
      />

      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="text-xs text-[#ff6b6b] mt-1.5 flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-sm">error</span>
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
