'use client';

import { useState, useEffect } from 'react';
import { X, QrCode, Clock, CheckCircle } from 'lucide-react';

interface GatePassModalProps {
  studentName: string;
  className: string;
  onClose: () => void;
}

export default function GatePassModal({ studentName, className: cls, onClose }: GatePassModalProps) {
  const [guardianName, setGuardianName]       = useState('Mr. R.K. Sharma');
  const [guardianRelation, setGuardianRelation] = useState('Grandfather');
  const [guardianPhone, setGuardianPhone]     = useState('98100 00001');
  const [generated, setGenerated]             = useState(false);
  const [otp]                                 = useState('8492');
  const [secondsLeft, setSecondsLeft]         = useState(0);

  useEffect(() => {
    if (!generated || secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [generated, secondsLeft]);

  function generate(e: React.FormEvent) {
    e.preventDefault();
    setGenerated(true);
    setSecondsLeft(45 * 60); // 45-minute window
  }

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden">
        {/* Header */}
        <div className="bg-blue-950 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm">Digital Pickup Gate Pass</span>
          </div>
          <button onClick={onClose} className="text-blue-300 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          {!generated ? (
            <form onSubmit={generate} className="space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-800">
                <strong>{studentName}</strong> ({cls}) will be collected by:
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Guardian Name</label>
                <input value={guardianName} onChange={e => setGuardianName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Relation</label>
                <input value={guardianRelation} onChange={e => setGuardianRelation(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Guardian Mobile</label>
                <input value={guardianPhone} onChange={e => setGuardianPhone(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none" />
              </div>

              <button type="submit"
                className="w-full bg-blue-950 hover:bg-blue-900 text-white font-semibold py-2.5 rounded-xl transition text-sm">
                Generate Gate Pass
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-bold text-green-700 uppercase tracking-wider">Active Pass · Ready for Gate Scan</span>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-left text-xs space-y-1">
                <p><span className="text-slate-500">Student:</span> <strong>{studentName}</strong></p>
                <p><span className="text-slate-500">Class:</span> {cls}</p>
                <p><span className="text-slate-500">Guardian:</span> {guardianName} ({guardianRelation})</p>
                <p><span className="text-slate-500">Mobile:</span> {guardianPhone}</p>
              </div>

              {/* Simulated QR */}
              <div className="bg-white border-2 border-slate-200 rounded-xl p-4 mx-auto w-32 h-32 flex items-center justify-center">
                <div className="grid grid-cols-5 gap-0.5">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div key={i} className={`w-4 h-4 rounded-sm ${
                      [0,1,2,3,4,5,9,10,14,15,19,20,21,22,23,24,7,12,17].includes(i)
                        ? 'bg-blue-950' : 'bg-white'
                    }`} />
                  ))}
                </div>
              </div>

              {/* OTP */}
              <div>
                <p className="text-xs text-slate-500 mb-1">4-Digit Gate OTP</p>
                <p className="text-5xl font-bold tracking-[0.3em] text-blue-950">{otp}</p>
              </div>

              {/* Countdown */}
              <div className={`flex items-center justify-center gap-2 text-sm font-medium ${
                secondsLeft < 300 ? 'text-red-600' : 'text-slate-600'
              }`}>
                <Clock className="w-4 h-4" />
                {secondsLeft > 0 ? `Expires in ${mins}:${secs}` : 'Pass Expired'}
              </div>

              <button onClick={() => setGenerated(false)}
                className="text-xs text-blue-700 hover:underline flex items-center gap-1 mx-auto">
                <CheckCircle className="w-3.5 h-3.5" /> Generate New Pass
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
