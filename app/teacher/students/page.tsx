'use client';

import { useState } from 'react';
import { Users, Search } from 'lucide-react';
import { CLASS_1A_STUDENTS } from '../../lib/dummyData';

const HOUSE_DOT: Record<string, string> = {
  Blue: 'bg-blue-500', Red: 'bg-red-500', Green: 'bg-green-500', Yellow: 'bg-yellow-500',
};
const HOUSE_BADGE: Record<string, string> = {
  Blue: 'bg-blue-100 text-blue-700', Red: 'bg-red-100 text-red-700',
  Green: 'bg-green-100 text-green-700', Yellow: 'bg-yellow-100 text-yellow-700',
};

export default function StudentsPage() {
  const [search, setSearch] = useState('');

  const visible = CLASS_1A_STUDENTS.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-5 md:p-8 max-w-3xl mx-auto space-y-6">

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-teal-100 rounded-xl flex items-center justify-center">
          <Users className="w-5 h-5 text-teal-700" />
        </div>
        <div>
          <h1 className="text-lg font-bold text-slate-800">My Class Students</h1>
          <p className="text-xs text-slate-400">Class 1-A · {CLASS_1A_STUDENTS.length} students</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search student name…"
          className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none"
        />
      </div>

      {/* Student cards */}
      <div className="space-y-3">
        {visible.map(s => (
          <div key={s.id} className="bg-white border border-slate-200 rounded-xl px-4 py-3 flex items-center gap-4">
            {/* Roll + House dot */}
            <div className="flex-shrink-0 text-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${HOUSE_DOT[s.house]} text-white text-xs font-bold`}>
                {String(s.rollNo).padStart(2, '0')}
              </div>
            </div>

            {/* Name + badges */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-slate-800">{s.name}</p>
              <p className="text-xs text-slate-500">{s.admissionNo} · Parent: {s.parentName}</p>
            </div>

            {/* House + Blood + Allergy */}
            <div className="flex flex-col items-end gap-1 flex-shrink-0">
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${HOUSE_BADGE[s.house]}`}>
                {s.house} House
              </span>
              <span className="text-xs text-slate-400">
                {s.bloodGroup}
                {s.allergies !== 'None' && ` · ⚠ ${s.allergies}`}
              </span>
            </div>
          </div>
        ))}

        {visible.length === 0 && (
          <div className="text-center py-10 text-slate-400 text-sm">No students match your search.</div>
        )}
      </div>
    </div>
  );
}
