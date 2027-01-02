'use client';

import { useState, useEffect } from 'react';
import { Save, Trophy, Coffee, BookOpen, CheckCircle, Search, Users } from 'lucide-react';
import { CLASS_1A_STUDENTS, INITIAL_ATTENDANCE, LITTLE_STEPS_LOGS, SCHOOL_TEACHER_INFO, SAMPLE_LEAVE_HISTORY } from '../lib/dummyData';
import { getStudents, getTodayAttendance, saveAttendance, getLittleStepsLogs, saveLittleStepsLog } from '../lib/db/attendance';
import { useSchool } from '../context/SchoolContext';
import type { AttendanceRecord, AttendanceStatus, LittleStepsLog, Student } from '../lib/types';

const HOUSE_DOT: Record<string, string> = {
  Blue: 'bg-blue-500', Red: 'bg-red-500', Green: 'bg-green-500', Yellow: 'bg-yellow-500',
};

const STATUS_CYCLE: Record<AttendanceStatus, AttendanceStatus> = {
  PRESENT: 'ABSENT', ABSENT: 'LATE', LATE: 'PRESENT', LEAVE: 'PRESENT',
};

type FilterType = 'ALL' | 'PRESENT' | 'ABSENT' | 'LATE';

function isOnLeaveToday(fromDate: string, toDate: string): boolean {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const from  = new Date(fromDate); from.setHours(0, 0, 0, 0);
  const to    = new Date(toDate);   to.setHours(0, 0, 0, 0);
  return today >= from && today <= to;
}

export default function TeacherRegister() {
  const { school } = useSchool();
  const { teacherName, className: classLabel } =
    SCHOOL_TEACHER_INFO[school.id] ?? SCHOOL_TEACHER_INFO['stmarys'];

  const [students, setStudents]       = useState<Student[]>(CLASS_1A_STUDENTS);
  const [attendance, setAttendance]   = useState<Record<string, AttendanceRecord>>(INITIAL_ATTENDANCE);
  const [logs, setLogs]               = useState<LittleStepsLog[]>(LITTLE_STEPS_LOGS);
  const [savedAt, setSavedAt]         = useState<string | null>(null);
  const [search, setSearch]           = useState('');
  const [filter, setFilter]           = useState<FilterType>('ALL');

  // Compute which students are on approved leave today
  const onLeaveToday = new Set(
    SAMPLE_LEAVE_HISTORY
      .filter(l => l.status === 'APPROVED' && isOnLeaveToday(l.fromDate, l.toDate))
      .map(l => l.studentId)
  );

  useEffect(() => {
    getStudents(school.id).then(setStudents);
    getTodayAttendance(school.id).then(att => {
      // Mark students on approved leave as LEAVE
      const patched = { ...att };
      onLeaveToday.forEach(id => {
        if (patched[id]) patched[id] = { ...patched[id], status: 'LEAVE' };
      });
      setAttendance(patched);
    });
    getLittleStepsLogs(school.id).then(setLogs);

    // Also read teacher-approved leaves from localStorage
    if (typeof window !== 'undefined') {
      try {
        const stored = JSON.parse(localStorage.getItem('teacher_leaves') ?? '[]') as typeof SAMPLE_LEAVE_HISTORY;
        stored.filter(l => l.status === 'APPROVED' && isOnLeaveToday(l.fromDate, l.toDate))
          .forEach(l => onLeaveToday.add(l.studentId));
      } catch { /* ignore */ }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [school.id]);

  const presentCount = Object.values(attendance).filter(r => r.status === 'PRESENT').length;
  const absentCount  = Object.values(attendance).filter(r => r.status === 'ABSENT').length;
  const lateCount    = Object.values(attendance).filter(r => r.status === 'LATE').length;
  const total        = students.length;

  const visibleStudents = students.filter(s => {
    const matchName   = s.name.toLowerCase().includes(search.toLowerCase());
    const rec         = attendance[s.id];
    const matchFilter = filter === 'ALL' || rec?.status === filter;
    return matchName && matchFilter;
  });

  function cycleAttendance(studentId: string) {
    if (onLeaveToday.has(studentId)) return; // Can't override an approved leave
    setAttendance(prev => {
      const current = prev[studentId]?.status ?? 'ABSENT';
      const next    = STATUS_CYCLE[current];
      return {
        ...prev,
        [studentId]: {
          ...prev[studentId],
          status: next,
          time: next === 'PRESENT' || next === 'LATE'
            ? new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
            : undefined,
        },
      };
    });
    setSavedAt(null);
  }

  function markAllPresent() {
    const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    setAttendance(prev => {
      const next = { ...prev };
      students.forEach(s => {
        if (!onLeaveToday.has(s.id)) {
          next[s.id] = { ...next[s.id], status: 'PRESENT', time };
        }
      });
      return next;
    });
    setSavedAt(null);
  }

  function addTag(studentId: string, tag: string, points: number) {
    const newLog: LittleStepsLog = {
      id:                 `ls-${Date.now()}`,
      studentId,
      time:               new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      tagTitle:           points > 0 ? `+${points} House Points` : tag,
      description:        tag,
      housePointsAwarded: points,
    };
    setLogs(prev => [newLog, ...prev]);
    saveLittleStepsLog(newLog, school.id);
    setSavedAt(null);
  }

  function handleSave() {
    saveAttendance(attendance, school.id);
    setSavedAt(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
  }

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  function statusButton(status: AttendanceStatus | undefined, studentId: string) {
    if (onLeaveToday.has(studentId)) {
      return (
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-500 cursor-default">
          🏥 On Leave
        </span>
      );
    }
    const s = status ?? 'ABSENT';
    const styles: Record<AttendanceStatus, string> = {
      PRESENT: 'bg-green-100 text-green-700 hover:bg-green-200',
      ABSENT:  'bg-red-100 text-red-700 hover:bg-red-200',
      LATE:    'bg-amber-100 text-amber-700 hover:bg-amber-200',
      LEAVE:   'bg-slate-100 text-slate-500 cursor-default',
    };
    const labels: Record<AttendanceStatus, string> = {
      PRESENT: '✓ Present', ABSENT: '✗ Absent', LATE: '⏱ Late', LEAVE: '🏥 On Leave',
    };
    return (
      <button onClick={() => cycleAttendance(studentId)}
        className={`text-xs font-bold px-3 py-1 rounded-full transition ${styles[s]}`}>
        {labels[s]}
      </button>
    );
  }

  const filters: { key: FilterType; label: string }[] = [
    { key: 'ALL',     label: 'All'     },
    { key: 'PRESENT', label: 'Present' },
    { key: 'ABSENT',  label: 'Absent'  },
    { key: 'LATE',    label: 'Late'    },
  ];

  return (
    <div className="p-5 md:p-8 max-w-4xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">{classLabel} Attendance Register</h1>
          <p className="text-sm text-slate-500 mt-0.5">{today} · {teacherName}</p>
        </div>
        <div className="flex items-center gap-4 text-sm font-semibold flex-wrap">
          <span className="text-green-600">{presentCount}/{total} Present</span>
          <span className="text-red-600">{absentCount} Absent</span>
          {lateCount > 0 && <span className="text-amber-600">{lateCount} Late</span>}
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-slate-200 rounded-full h-2 overflow-hidden">
        <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: `${(presentCount / total) * 100}%` }} />
      </div>

      {/* Toolbar: Search + Mark All */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search student name…"
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-900 focus:outline-none"
          />
        </div>
        <button onClick={markAllPresent}
          className="flex items-center gap-2 bg-green-700 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-xl transition flex-shrink-0">
          <Users className="w-4 h-4" /> Mark All Present
        </button>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 flex-wrap">
        {filters.map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`text-xs font-semibold px-3 py-1.5 rounded-full transition ${
              filter === f.key
                ? 'bg-blue-950 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Attendance Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        {/* House legend */}
        <div className="flex items-center gap-4 px-4 py-2.5 bg-slate-50 border-b border-slate-200 flex-wrap">
          {['Blue', 'Red', 'Green', 'Yellow'].map(h => (
            <span key={h} className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className={`w-2 h-2 rounded-full ${HOUSE_DOT[h]}`} />
              {h} House
            </span>
          ))}
        </div>

        <div className="grid grid-cols-12 gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <span className="col-span-1">#</span>
          <span className="col-span-4">Student</span>
          <span className="col-span-3">Status</span>
          <span className="col-span-4">Quick Tags</span>
        </div>

        {visibleStudents.length === 0 && (
          <div className="text-center py-10 text-slate-400 text-sm">No students match the current filter.</div>
        )}

        {visibleStudents.map(student => {
          const rec = attendance[student.id];
          return (
            <div key={student.id}
              className="grid grid-cols-12 gap-2 px-4 py-3 items-center border-b border-slate-100 last:border-0 hover:bg-slate-50 transition">

              <span className="col-span-1 text-xs text-slate-400 font-medium">{String(student.rollNo).padStart(2, '0')}</span>

              <div className="col-span-4 flex items-center gap-2 min-w-0">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${HOUSE_DOT[student.house]}`} />
                <span className="text-sm font-medium text-slate-800 truncate">{student.name}</span>
              </div>

              <div className="col-span-3">
                {statusButton(rec?.status, student.id)}
              </div>

              <div className="col-span-4 flex items-center gap-1.5 flex-wrap">
                <button onClick={() => addTag(student.id, 'Awarded for good behaviour', 5)}
                  title="+5 House Points"
                  className="p-1 rounded-lg bg-amber-100 text-amber-700 hover:bg-amber-200 transition">
                  <Trophy className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => addTag(student.id, 'Finished full tiffin', 0)}
                  title="Lunch Finished"
                  className="p-1 rounded-lg bg-orange-100 text-orange-700 hover:bg-orange-200 transition">
                  <Coffee className="w-3.5 h-3.5" />
                </button>
                <button onClick={() => addTag(student.id, 'Homework checked and complete', 0)}
                  title="Homework Done"
                  className="p-1 rounded-lg bg-blue-100 text-blue-700 hover:bg-blue-200 transition">
                  <BookOpen className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity Log */}
      {logs.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <h2 className="font-bold text-slate-800 mb-3 text-sm">Recent Activity Tags (Live)</h2>
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {logs.slice(0, 6).map(log => {
              const student = students.find(s => s.id === log.studentId);
              return (
                <div key={log.id} className="flex items-start gap-3 text-xs">
                  <span className="text-slate-400 flex-shrink-0 w-14">{log.time}</span>
                  <span className="font-medium text-slate-700 flex-shrink-0">{student?.name}</span>
                  <span className="text-slate-500">{log.description}</span>
                  {log.housePointsAwarded > 0 && (
                    <span className="ml-auto text-amber-700 font-bold flex-shrink-0">+{log.housePointsAwarded}pts</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Save Button + Toast */}
      <div className="flex items-center justify-end gap-4">
        {savedAt && (
          <div className="flex items-center gap-2 text-sm text-green-700 font-medium">
            <CheckCircle className="w-4 h-4" />
            Saved · Last saved at {savedAt}
          </div>
        )}
        <button onClick={handleSave}
          className="text-white font-semibold px-6 py-2.5 rounded-xl flex items-center gap-2 transition text-sm"
          style={{ background: school.branding.primaryColor }}>
          <Save className="w-4 h-4" /> Save &amp; Notify Parents
        </button>
      </div>

    </div>
  );
}
