'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { School, Home, ClipboardList, Users, IndianRupee, QrCode, LogOut, Bell, ClipboardCheck } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import type { Role } from '../lib/types';

const NAV_ITEMS: Record<Role, { href: string; label: string; icon: React.ElementType }[]> = {
  PARENT: [
    { href: '/parent',         label: 'Dashboard',   icon: Home },
    { href: '/parent',         label: 'Fee Receipt',  icon: IndianRupee },
    { href: '/parent',         label: 'Gate Pass',    icon: QrCode },
  ],
  TEACHER: [
    { href: '/teacher',        label: 'Attendance',   icon: ClipboardList },
  ],
  ADMIN: [
    { href: '/admin/admissions',     label: 'Admissions',         icon: Users          },
    { href: '/admin/registrations',  label: 'All Registrations',  icon: ClipboardList  },
    { href: '/admin/notifications',  label: 'Notifications',      icon: Bell           },
    { href: '/admin/pre-tests',      label: 'Pre-Tests',          icon: ClipboardCheck },
    { href: '/admin/fees-payroll',   label: 'Fees & Payroll',     icon: IndianRupee    },
  ],
  ACCOUNTANT: [
    { href: '/admin/admissions', label: 'Fees',       icon: IndianRupee },
  ],
};

export default function Sidebar({ role }: { role: Role }) {
  const { currentUser, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const items = NAV_ITEMS[role] ?? [];

  function handleLogout() {
    logout();
    router.push('/');
  }

  return (
    <aside className="hidden md:flex flex-col w-56 bg-blue-950 text-white min-h-screen flex-shrink-0">
      {/* Logo */}
      <div className="p-5 border-b border-blue-900 flex items-center gap-3">
        <div className="w-9 h-9 bg-amber-400 text-blue-950 rounded-full flex items-center justify-center flex-shrink-0">
          <School className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold leading-tight">St. Mary&apos;s</p>
          <p className="text-xs text-blue-300">Convent School</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={label} href={href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                active ? 'bg-white/10 text-white' : 'text-blue-200 hover:bg-white/5 hover:text-white'
              }`}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="p-4 border-t border-blue-900">
        {currentUser && (
          <p className="text-xs text-blue-300 mb-3 truncate">{currentUser.name}</p>
        )}
        <button onClick={handleLogout}
          className="flex items-center gap-2 text-xs text-red-300 hover:text-red-200 transition w-full">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </aside>
  );
}
