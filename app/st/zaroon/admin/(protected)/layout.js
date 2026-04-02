import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import AdminSidebar from '@/components/AdminSidebar';

export default async function AdminLayout({ children }) {
  const session = await auth();
  if (!session) redirect('/st/zaroon/admin/panel');

  return (
    <div className="min-h-screen text-[#dae2fd]"
      style={{ background: 'linear-gradient(160deg, #060e20 0%, #0b1326 50%, #0d1a2e 100%)' }}>
      {/* Ambient orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] right-[10%] w-[35%] h-[40%] rounded-full opacity-10"
          style={{ background: 'radial-gradient(circle, #65d9c7 0%, transparent 70%)', filter: 'blur(80px)' }} />
        <div className="absolute bottom-[5%] left-[20%] w-[25%] h-[30%] rounded-full opacity-5"
          style={{ background: 'radial-gradient(circle, #ffb95f 0%, transparent 70%)', filter: 'blur(80px)' }} />
      </div>

      <AdminSidebar user={session.user} />

      {/* Desktop: ml-64 | Mobile: pt-16 (top bar height) */}
      <main className="lg:ml-64 pt-16 lg:pt-0 min-h-screen p-5 sm:p-8 lg:p-12">
        {children}
      </main>
    </div>
  );
}
