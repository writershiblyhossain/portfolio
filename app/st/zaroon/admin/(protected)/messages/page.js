'use client';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ConfirmToast, { useConfirm, useToast, Toast } from '@/components/ConfirmToast';

export default function MessagesAdminPage() {
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const { confirm, confirmState, handleResolve } = useConfirm();
  const { toast, showToast } = useToast();

  async function load() {
    setLoading(true);
    const res = await fetch('/api/messages');
    const data = await res.json();
    setMessages(data);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function markRead(msg) {
    if (msg.read) return;
    await fetch(`/api/messages/${msg._id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ read: true }),
    });
    setMessages(prev => prev.map(m => m._id === msg._id ? { ...m, read: true } : m));
    setSelected(prev => prev?._id === msg._id ? { ...prev, read: true } : prev);
  }

  async function handleDelete(id) {
    const ok = await confirm('This message will be permanently deleted.', 'Delete Message');
    if (!ok) return;
    await fetch(`/api/messages/${id}`, { method: 'DELETE' });
    if (selected?._id === id) setSelected(null);
    showToast('Message deleted successfully');
    load();
  }

  function openMessage(msg) {
    setSelected(msg);
    markRead(msg);
  }

  const unread = messages.filter(m => !m.read).length;

  function formatDate(d) {
    if (!d) return '';
    const date = new Date(d);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  return (
    <>
    <ConfirmToast state={confirmState} onResolve={handleResolve} />
    <Toast toast={toast} />
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <header className="flex flex-wrap justify-between items-start sm:items-end mb-6 sm:mb-10 gap-4">
        <div>
          <span className="text-xs font-bold tracking-[0.2em] text-[#65d9c7] uppercase">Admin Panel</span>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tighter text-[#dae2fd] mt-1 flex items-center gap-3">
            Messages
            {unread > 0 && (
              <span className="text-sm bg-[#65d9c7] text-[#003731] px-2.5 py-0.5 rounded-full font-bold">
                {unread} new
              </span>
            )}
          </h1>
          <p className="text-[#bcc9c5] text-sm mt-1">{messages.length} total messages</p>
        </div>
      </header>

      {loading ? (
        <div className="flex items-center justify-center py-32">
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 rounded-full border-2 border-[#65d9c7]/20 border-t-[#65d9c7]" />
        </div>
      ) : messages.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-32 text-[#bcc9c5]">
          <span className="material-symbols-outlined text-7xl text-[#65d9c7]/20 mb-6 block">mail</span>
          <p>No messages yet.</p>
        </motion.div>
      ) : (
        <div className="grid lg:grid-cols-5 gap-5 lg:h-[calc(100vh-220px)]">
          {/* List */}
          <div className="lg:col-span-2 space-y-2 lg:overflow-y-auto pr-1">
            {messages.map((msg, i) => (
              <motion.div key={msg._id}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => openMessage(msg)}
                className={`p-4 rounded-2xl cursor-pointer border transition-all ${
                  selected?._id === msg._id
                    ? 'border-[#65d9c7]/30 bg-[#65d9c7]/8'
                    : 'border-[#3d4946]/10 hover:bg-[#222a3d]'
                } ${!msg.read ? 'bg-[#222a3d]' : 'bg-[#171f33]'}`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2 min-w-0">
                    {!msg.read && <span className="w-2 h-2 rounded-full bg-[#65d9c7] flex-shrink-0" />}
                    <span className={`text-sm font-bold truncate ${msg.read ? 'text-[#bcc9c5]' : 'text-[#dae2fd]'}`}>
                      {msg.name || 'Anonymous'}
                    </span>
                  </div>
                  <span className="text-[10px] text-[#3d4946] flex-shrink-0">
                    {formatDate(msg.createdAt)}
                  </span>
                </div>
                <p className="text-xs text-[#bcc9c5]/60 truncate mb-1">{msg.email}</p>
                {msg.subject && (
                  <p className="text-xs font-bold text-[#bcc9c5] truncate">{msg.subject}</p>
                )}
                <p className="text-xs text-[#bcc9c5]/50 truncate mt-1">{msg.message}</p>
              </motion.div>
            ))}
          </div>

          {/* Detail */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {selected ? (
                <motion.div key={selected._id}
                  initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="bg-[#171f33] rounded-2xl border border-[#3d4946]/10 p-8 h-full flex flex-col"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h2 className="text-xl font-bold text-[#dae2fd]">{selected.name || 'Anonymous'}</h2>
                      <a href={`mailto:${selected.email}`}
                        className="text-sm text-[#65d9c7] hover:underline mt-0.5 block">
                        {selected.email}
                      </a>
                      <p className="text-xs text-[#3d4946] mt-1">{formatDate(selected.createdAt)}</p>
                    </div>
                    <div className="flex gap-2">
                      {selected.email && (
                        <motion.a href={`mailto:${selected.email}`}
                          whileHover={{ scale: 1.1 }}
                          className="p-2 text-[#bcc9c5] hover:text-[#65d9c7] hover:bg-[#65d9c7]/10 rounded-xl transition-all">
                          <span className="material-symbols-outlined text-sm">reply</span>
                        </motion.a>
                      )}
                      <motion.button whileHover={{ scale: 1.1 }} onClick={() => handleDelete(selected._id)}
                        className="p-2 text-[#bcc9c5] hover:text-[#ffb4ab] hover:bg-[#ffb4ab]/10 rounded-xl transition-all">
                        <span className="material-symbols-outlined text-sm">delete</span>
                      </motion.button>
                    </div>
                  </div>

                  {selected.subject && (
                    <div className="mb-5 pb-5 border-b border-[#3d4946]/20">
                      <span className="text-xs font-bold uppercase tracking-widest text-[#bcc9c5]">Subject</span>
                      <p className="text-[#dae2fd] font-bold mt-1">{selected.subject}</p>
                    </div>
                  )}

                  <div className="flex-1">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#bcc9c5] block mb-3">Message</span>
                    <p className="text-[#bcc9c5] leading-relaxed whitespace-pre-wrap">{selected.message}</p>
                  </div>

                  {selected.email && (
                    <div className="mt-8 pt-6 border-t border-[#3d4946]/20">
                      <a href={`mailto:${selected.email}?subject=Re: ${selected.subject || 'Your message'}`}
                        className="inline-flex items-center gap-2 px-6 py-3 bg-[#65d9c7] text-[#003731] rounded-full text-sm font-bold hover:brightness-110 transition-all">
                        <span className="material-symbols-outlined text-sm">reply</span>
                        Reply via Email
                      </a>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div key="empty"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="h-full flex flex-col items-center justify-center text-[#bcc9c5] bg-[#171f33] rounded-2xl border border-[#3d4946]/10"
                >
                  <span className="material-symbols-outlined text-5xl text-[#65d9c7]/20 mb-4">mark_email_unread</span>
                  <p className="text-sm">Select a message to read</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </motion.div>
    </>
  );
}
