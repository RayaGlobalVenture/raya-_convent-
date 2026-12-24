'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../lib/AuthContext';
import Sidebar from '../components/Sidebar';

export default function ParentLayout({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser) router.push('/login');
  }, [currentUser, router]);

  if (!currentUser) return null;

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar role="PARENT" />
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  );
}
