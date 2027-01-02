'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { School, Home, ClipboardList, Users, IndianRupee, QrCode, LogOut, Bell, ClipboardCheck, BookOpen, Calendar } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { useSchool } from '../context/SchoolContext';
import type { Role } from '../lib/types';

type NavItem = { href: string; label: string; icon: React.ElementType; badge?: number };

const NAV_ITEMS: Record<Role, NavItem[]> = {
  PARENT: [
    { href: '/parent',          label: 'Dashboard',           icon: Home        },
    { href: '/parent/homework', label: 'Homework & Diary',    icon: BookOpen    },
    { href: '/parent/notices',  label: 'Notices & Circulars', icon: Bell        },
    { href: '/parent/leaves',   label: 'Leave Requests',      icon: Calendar    },
    { href: '/parent',          label: 'Fee Receipt',         icon: IndianRupee },
    { href: '/parent',          label: 'Gate Pass',           icon: QrCode      },
  ],
  TEACHER: [
    { href: '/teacher',          label: 'Attendance',         icon: ClipboardList  },
    { href: '/teacher/leaves',   label: 'Leave Requests',     icon: Calendar, badge: 1 },
    { href: '/teacher/homework', label: 'Homework & Diary',   icon: BookOpen       },
    { href: '/teacher/marks',    label: 'Marks & Exams',      icon: ClipboardCheck },
    { href: '/teacher/students', label: 'My Class Students',  icon: Users          },
  ],
  ADMIN: [
    { href: '/admin/admissions',     label: 'Admissions',         icon: Users          },
    { href: '/admin/registrations',  label: 'All Registrations',  icon: ClipboardList  },
    { href: '/admin/notifications',  label: 'Notifications',      icon: Bell           },
    { href: '/admin/pre-tests',      label: 'Pre-Tests',          icon: ClipboardCheck },
    { href: '/admin/fees-payroll',   label: 'Fees & Payroll',     icon: IndianRupee    },
  ],
  ACCOUNTANT: [
    { href: '/admin/admissions', label: 'Fees', icon: IndianRupee },
  ],
};

export default function Sidebar({ role }: { role: Role }) {
  const { currentUser, logout } = useAuth();
  const { school } = useSchool();
  const pathname = usePathname();
  const router = useRouter();

  const items = NAV_ITEMS[role] ?? [];

  function handleLogout() {
    logout();
    router.push('/');
  }

  return (
    <aside className="hidden md:flex flex-col w-56 text-white min-h-screen flex-shrink-0"
      style={{ background: school.branding.primaryColor }}>
      {/* Logo */}
      <div className="p-5 border-b border-white/10 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 overflow-hidden"
          style={{ background: school.branding.accentColor, color: school.branding.primaryColor }}>
          {school.logoBase64
            ? <img src={school.logoBase64} alt="logo" className="w-9 h-9 object-cover" />
            : <School className="w-5 h-5" />}
        </div>
        <div className="min-w-0">
          <p className="text-xs font-bold leading-tight truncate">{school.shortName}</p>
          <p className="text-xs text-white/50 truncate">{school.shortSubtitle}</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1">
        {items.map(({ href, label, icon: Icon, badge }) => {
          const active = pathname === href;
          return (
            <Link key={label} href={href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition ${
                active ? 'bg-white/10 text-white' : 'text-white/60 hover:bg-white/5 hover:text-white'
              }`}>
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span className="flex-1">{label}</span>
              {badge ? (
                <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="p-4 border-t border-white/10">
        {currentUser && (
          <p className="text-xs text-white/50 mb-3 truncate">{currentUser.name}</p>
        )}
        <button onClick={handleLogout}
          className="flex items-center gap-2 text-xs text-red-300 hover:text-red-200 transition w-full">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>
    </aside>
  );
}
