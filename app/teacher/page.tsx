'use client';

import { useState, useEffect } from 'react';
import { Save, Trophy, Coffee, BookOpen, CheckCircle } from 'lucide-react';
import { CLASS_1A_STUDENTS, INITIAL_ATTENDANCE, LITTLE_STEPS_LOGS } from '../lib/dummyData';
import { getStudents, getTodayAttendance, saveAttendance, getLittleStepsLogs, saveLittleStepsLog } from '../lib/db/attendance';
import { useSchool } from '../context/SchoolContext';
import type { AttendanceRecord, LittleStepsLog, Student } from '../lib/types';

const HOUSE_DOT: Record<string, string> = {
  Blue: 'bg-blue-500', Red: 'bg-red-500', Green: 'bg-green-500', Yellow: 'bg-yellow-500',
};

export default function TeacherRegister() {
  const { school } = useSchool();
  const [students, setStudents]     = useState<Student[]>(CLASS_1A_STUDENTS);
  const [attendance, setAttendance] = useState<Record<string, AttendanceRecord>>(INITIAL_ATTENDANCE);
  const [logs, setLogs]             = useState<LittleStepsLog[]>(LITTLE_STEPS_LOGS);
  const [saved, setSaved]           = useState(false);

  useEffect(() => {
    getStudents(school.id).then(setStudents);
    getTodayAttendance(school.id).then(setAttendance);
    getLittleStepsLogs(school.id).then(setLogs);
  }, [school.id]);

  const presentCount = Object.values(attendance).filter(r => r.status === 'PRESENT').length;
  const absentCount  = Object.values(attendance).filter(r => r.status === 'ABSENT').length;
  const total        = students.length;

  function toggleAttendance(studentId: string) {
    setAttendance(prev => ({
      ...prev,
      [studentId]: {
        ...prev[studentId],
        status: prev[studentId].status === 'PRESENT' ? 'ABSENT' : 'PRESENT',
        time:   prev[studentId].status === 'ABSENT' ? new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) : undefined,
      },
    }));
    setSaved(false);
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
    setSaved(false);
  }

  function handleSave() {
    saveAttendance(attendance, school.id);
    setSaved(true);
    setTimeout(() => setSaved(false), 4000);
  }

  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return (
    <div className="p-5 md:p-8 max-w-4xl mx-auto space-y-6">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-800">Class 1-A Attendance Register</h1>
          <p className="text-sm text-slate-500 mt-0.5">{today} · Miss Priya Nair</p>
        </div>
        <div className="flex items-center gap-4 text-sm font-semibold">
          <span className="text-green-600">{presentCount}/{total} Present</span>
          <span className="text-red-600">{absentCount} Absent</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="bg-slate-200 rounded-full h-2 overflow-hidden">
        <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: `${(presentCount / total) * 100}%` }} />
      </div>

      {/* Attendance Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-12 gap-2 px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <span className="col-span-1">#</span>
          <span className="col-span-4">Student</span>
          <span className="col-span-3">Status</span>
          <span className="col-span-4">Quick Tags</span>
        </div>

        {students.map(student => {
          const rec     = attendance[student.id];
          const isPresent = rec?.status === 'PRESENT';

          return (
            <div key={student.id}
              className="grid grid-cols-12 gap-2 px-4 py-3 items-center border-b border-slate-100 last:border-0 hover:bg-slate-50 transition">

              {/* Roll No */}
              <span className="col-span-1 text-xs text-slate-400 font-medium">{String(student.rollNo).padStart(2,'0')}</span>

              {/* Name + House */}
              <div className="col-span-4 flex items-center gap-2 min-w-0">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${HOUSE_DOT[student.house]}`} />
                <span className="text-sm font-medium text-slate-800 truncate">{student.name}</span>
              </div>

              {/* Attendance Toggle */}
              <div className="col-span-3">
                <button onClick={() => toggleAttendance(student.id)}
                  className={`text-xs font-bold px-3 py-1 rounded-full transition ${
                    isPresent
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-red-100 text-red-700 hover:bg-red-200'
                  }`}>
                  {isPresent ? '✓ Present' : '✗ Absent'}
                </button>
              </div>

              {/* Quick Tags */}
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

      {/* Save Button */}
      <div className="flex justify-end">
        {saved && (
          <div className="mr-4 flex items-center gap-2 text-sm text-green-700 font-medium">
            <CheckCircle className="w-4 h-4" />
            Attendance saved. {absentCount} absent parent{absentCount !== 1 ? 's' : ''} notified.
          </div>
        )}
        <button onClick={handleSave}
          className="bg-blue-950 hover:bg-blue-900 text-white font-semibold px-6 py-2.5 rounded-xl flex items-center gap-2 transition text-sm">
          <Save className="w-4 h-4" /> Save &amp; Notify Parents
        </button>
      </div>

    </div>
  );
}
