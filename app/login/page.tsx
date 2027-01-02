'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { School, User, BookOpen, ShieldCheck, Eye, EyeOff, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { useSchool } from '../context/SchoolContext';
import { DEMO_USERS } from '../lib/dummyData';
import { loginUser } from '../lib/db/users';
import type { Role } from '../lib/types';

type Step = 1 | 2;

const ROLE_ROUTES: Record<Role, string> = {
  PARENT:     '/parent',
  TEACHER:    '/teacher',
  ADMIN:      '/admin/admissions',
  ACCOUNTANT: '/admin/admissions',
};

export default function LoginPage() {
  const { login } = useAuth();
  const { school, setActiveSchool } = useSchool();
  const router = useRouter();

  const [role, setRole]                 = useState<Role>('PARENT');
  const [step, setStep]                 = useState<Step>(1);
  const [identifier, setIdentifier]     = useState(DEMO_USERS['PARENT'].phone);
  const [password, setPassword]         = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [useOtp, setUseOtp]             = useState(false);
  const [otp, setOtp]                   = useState('');
  const [error, setError]               = useState('');
  const [loading, setLoading]           = useState(false);

  function switchRole(r: Role) {
    setRole(r);
    setIdentifier(DEMO_USERS[r].phone);
    setError('');
  }

  function handleContinue(e: React.FormEvent) {
    e.preventDefault();
    if (!identifier.trim()) { setError('Please enter your mobile number or email.'); return; }
    setError('');
    setStep(2);
  }

  async function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    if (!useOtp && !password.trim()) { setError('Please enter your password.'); return; }
    if (useOtp && otp.length !== 4)  { setError('Please enter the 4-digit SMS OTP.'); return; }
    setError('');

    if (role === 'ADMIN') {
      if (identifier.trim() === '8766825119' && password.trim() === '12345') {
        login(DEMO_USERS['ADMIN']);
        router.push(ROLE_ROUTES['ADMIN']);
        return;
      }
      setLoading(true);
      const user = await loginUser(identifier, password, 'ADMIN');
      setLoading(false);
      if (!user) { setError('Wrong phone number or password.'); return; }
      login(user);
      if (user.schoolId) setActiveSchool(user.schoolId);
      router.push(ROLE_ROUTES['ADMIN']);
    } else {
      login(DEMO_USERS[role]);
      router.push(ROLE_ROUTES[role]);
    }
  }

  function quickLogin(r: Role) {
    login(DEMO_USERS[r]);
    router.push(ROLE_ROUTES[r]);
  }

  const user = DEMO_USERS[role];

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">

        {/* School Header */}
        <div className="bg-blue-950 text-white p-6 text-center">
          <div className="w-12 h-12 bg-amber-400 text-blue-950 rounded-full flex items-center justify-center mx-auto mb-3">
            <School className="w-7 h-7" />
          </div>
          <h1 className="text-lg font-bold tracking-wide">{school.name.toUpperCase()}</h1>
          <p className="text-xs text-blue-200 mt-1">&quot;{school.tagline}&quot; · Est. {school.estYear}</p>
        </div>

        <div className="p-6 space-y-5">
          {step === 1 ? (
            <form onSubmit={handleContinue} className="space-y-5">
              {/* Role Tabs */}
              <div className="grid grid-cols-3 gap-2 bg-slate-100 p-1 rounded-xl">
                {([
                  { id: 'PARENT' as Role,  label: 'Parent',  Icon: User },
                  { id: 'TEACHER' as Role, label: 'Teacher', Icon: BookOpen },
                  { id: 'ADMIN' as Role,   label: 'Admin',   Icon: ShieldCheck },
                ] as const).map(({ id, label, Icon }) => (
                  <button key={id} type="button" onClick={() => switchRole(id)}
                    className={`flex items-center justify-center gap-1.5 py-2 text-sm font-medium rounded-lg transition ${
                      role === id ? 'bg-white text-blue-950 shadow-sm' : 'text-slate-500 hover:text-slate-800'
                    }`}>
                    <Icon className="w-4 h-4" />{label}
                  </button>
                ))}
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-800">Welcome back!</h2>
                <p className="text-sm text-slate-500">Sign in to your {role.toLowerCase()} portal.</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Registered Mobile Number or Email
                </label>
                <input
                  type="text"
                  value={identifier}
                  onChange={e => setIdentifier(e.target.value)}
                  placeholder={user.phone}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none text-sm"
                />
              </div>

              {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

              <button type="submit"
                className="w-full bg-blue-950 hover:bg-blue-900 text-white font-semibold py-2.5 rounded-xl flex items-center justify-center gap-2 transition">
                Continue <ArrowRight className="w-4 h-4" />
              </button>

              {/* Demo Quick Login */}
              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-400 text-center mb-3">— Demo quick login —</p>
                <div className="grid grid-cols-2 gap-2">
                  {(['PARENT', 'TEACHER'] as Role[]).map(r => (
                    <button key={r} type="button" onClick={() => quickLogin(r)}
                      className="py-1.5 text-xs font-medium border border-blue-200 text-blue-800 rounded-lg hover:bg-blue-50 transition">
                      {r.charAt(0) + r.slice(1).toLowerCase()}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-center text-xs text-slate-400">
                <Link href="/" className="text-blue-700 hover:underline">← Back to Home</Link>
              </p>

              <p className="text-center text-xs text-slate-500">
                New admission?{' '}
                <Link href="/register" className="text-blue-700 font-semibold hover:underline">
                  Register here →
                </Link>
              </p>
            </form>
          ) : (
            <form onSubmit={handleSignIn} className="space-y-5">
              <button type="button" onClick={() => { setStep(1); setError(''); }}
                className="text-sm text-slate-500 hover:text-blue-950 flex items-center gap-1">
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              {/* Greeting Card */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <p className="font-bold text-blue-950">
                  {role === 'ADMIN' ? 'Admin Portal' : user.name}
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  {role === 'ADMIN'
                    ? 'Enter your registered phone number and password.'
                    : user.subtitle}
                </p>
              </div>

              {!useOtp ? (
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-sm font-medium text-slate-700">Enter Password</label>
                    <button type="button" className="text-xs text-blue-700 hover:underline">Forgot Password?</button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full px-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none pr-10 text-sm"
                    />
                    <button type="button" onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-700">
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Enter 4-Digit SMS OTP
                  </label>
                  <input
                    type="text"
                    maxLength={4}
                    value={otp}
                    onChange={e => setOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="e.g. 8492"
                    className="w-full px-4 py-2.5 text-center tracking-widest text-xl font-bold border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-900 focus:outline-none"
                  />
                </div>
              )}

              {error && <p className="text-xs text-red-600 font-medium">{error}</p>}

              <button type="submit" disabled={loading}
                className="w-full bg-blue-950 hover:bg-blue-900 text-white font-semibold py-2.5 rounded-xl transition disabled:opacity-60">
                {loading ? 'Signing in…' : 'Sign In'}
              </button>

              <div className="flex items-center gap-3">
                <div className="flex-1 border-t border-slate-200" />
                <span className="text-xs text-slate-400">OR</span>
                <div className="flex-1 border-t border-slate-200" />
              </div>

              <button type="button" onClick={() => { setUseOtp(!useOtp); setError(''); }}
                className="w-full border border-blue-200 bg-blue-50/50 hover:bg-blue-50 text-blue-950 text-sm font-medium py-2.5 rounded-xl transition">
                {useOtp ? 'Login with Password Instead' : 'Login via 4-Digit SMS OTP'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
