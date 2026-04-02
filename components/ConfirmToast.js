'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useCallback } from 'react';

// ── Confirm Hook ──────────────────────────────────────────────────────────────
export function useConfirm() {
  const [state, setState] = useState(null);
  const resolveRef = useRef(null);

  const confirm = useCallback((message, label = 'Delete') => {
    return new Promise((resolve) => {
      resolveRef.current = resolve;
      setState({ message, label });
    });
  }, []);

  function handleResolve(value) {
    resolveRef.current?.(value);
    resolveRef.current = null;
    setState(null);
  }

  return { confirm, confirmState: state, handleResolve };
}

// ── Success Toast Hook ────────────────────────────────────────────────────────
export function useToast() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback((message, type = 'success') => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast({ message, type });
    timerRef.current = setTimeout(() => setToast(null), 3000);
  }, []);

  return { toast, showToast };
}

// ── Confirm Dialog ────────────────────────────────────────────────────────────
export default function ConfirmToast({ state, onResolve }) {
  return (
    <AnimatePresence>
      {state && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-4 sm:p-6"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)' }}
          onClick={() => onResolve(false)}
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-2xl border border-white/10 overflow-hidden"
            style={{
              background: 'rgba(13,20,40,0.99)',
              backdropFilter: 'blur(40px)',
              boxShadow: '0 24px 60px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.06)',
            }}
          >
            <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,107,107,0.7), transparent)' }} />
            <div className="p-6">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 border border-[#ff6b6b]/20"
                style={{ background: 'rgba(255,107,107,0.08)' }}>
                <span className="material-symbols-outlined text-[#ff6b6b] text-xl">delete_forever</span>
              </div>
              <h3 className="text-base font-bold text-white mb-1">{state.label}</h3>
              <p className="text-sm text-[#bcc9c5] leading-relaxed mb-6">{state.message}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => onResolve(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold text-[#bcc9c5] border border-white/10 hover:bg-white/5 transition-all"
                >
                  Cancel
                </button>
                <motion.button
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                  onClick={() => onResolve(true)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold flex items-center justify-center gap-1.5 text-white"
                  style={{ background: 'linear-gradient(135deg, #ff6b6b, #c0392b)', boxShadow: '0 4px 16px rgba(255,107,107,0.3)' }}
                >
                  <span className="material-symbols-outlined text-sm">delete</span>
                  {state.label}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Success Toast UI ──────────────────────────────────────────────────────────
export function Toast({ toast }) {
  const icons = { success: 'check_circle', error: 'error', info: 'info' };
  const colors = { success: '#65d9c7', error: '#ff6b6b', info: '#7bd0ff' };

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-[300] flex items-center gap-3 px-5 py-3.5 rounded-2xl border border-white/10 shadow-2xl"
          style={{
            background: 'rgba(13,20,40,0.97)',
            backdropFilter: 'blur(40px)',
            boxShadow: `0 8px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06), 0 0 0 1px ${colors[toast.type]}22`,
          }}
        >
          <span className="material-symbols-outlined text-lg" style={{ color: colors[toast.type] }}>
            {icons[toast.type]}
          </span>
          <span className="text-sm font-bold text-white">{toast.message}</span>
          {/* Progress bar */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: 3, ease: 'linear' }}
            className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full origin-left"
            style={{ background: colors[toast.type] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
