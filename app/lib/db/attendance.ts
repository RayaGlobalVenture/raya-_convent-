import { supabase, isSupabaseConfigured } from '../supabase';
import { CLASS_1A_STUDENTS, INITIAL_ATTENDANCE, LITTLE_STEPS_LOGS } from '../dummyData';
import type { Student, AttendanceRecord, LittleStepsLog } from '../types';

export async function getStudents(schoolId?: string): Promise<Student[]> {
  if (!isSupabaseConfigured) return CLASS_1A_STUDENTS;
  try {
    const { data, error } = await supabase.from('students').select('*').order('roll_no', { ascending: true });
    if (error || !data || data.length === 0) return CLASS_1A_STUDENTS;
    return data.map(row => ({
      id:          String(row.id),
      admissionNo: String(row.admission_no),
      rollNo:      Number(row.roll_no),
      name:        String(row.name),
      className:   String(row.class_name),
      section:     String(row.section ?? ''),
      house:       row.house as Student['house'],
      bloodGroup:  String(row.blood_group ?? ''),
      allergies:   String(row.allergies ?? ''),
      parentId:    String(row.parent_id ?? ''),
      parentName:  String(row.parent_name ?? ''),
    }));
  } catch {
    return CLASS_1A_STUDENTS;
  }
}

export async function getTodayAttendance(schoolId?: string): Promise<Record<string, AttendanceRecord>> {
  if (!isSupabaseConfigured) return INITIAL_ATTENDANCE;
  try {
    const today = new Date().toISOString().split('T')[0];
    const { data, error } = await supabase.from('attendance_records').select('*').eq('date', today);
    if (error || !data || data.length === 0) return INITIAL_ATTENDANCE;
    const record: Record<string, AttendanceRecord> = {};
    for (const row of data) {
      record[String(row.student_id)] = {
        studentId:       String(row.student_id),
        status:          (row.status as AttendanceRecord['status']) ?? 'PRESENT',
        time:            row.time ? String(row.time) : undefined,
        parentNotified:  Boolean(row.parent_notified),
      };
    }
    return record;
  } catch {
    return INITIAL_ATTENDANCE;
  }
}

export async function saveAttendance(
  records: Record<string, AttendanceRecord>,
  schoolId?: string,
): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    const today = new Date().toISOString().split('T')[0];
    const rows = Object.values(records).map(r => ({
      student_id:       r.studentId,
      date:             today,
      status:           r.status,
      time:             r.time,
      parent_notified:  r.parentNotified,
      school_id:        schoolId,
    }));
    await supabase.from('attendance_records').upsert(rows, { onConflict: 'student_id,date' });
  } catch { /* ignore */ }
}

export async function getLittleStepsLogs(schoolId?: string): Promise<LittleStepsLog[]> {
  if (!isSupabaseConfigured) return LITTLE_STEPS_LOGS;
  try {
    const { data, error } = await supabase.from('little_steps_logs').select('*').order('id', { ascending: true });
    if (error || !data || data.length === 0) return LITTLE_STEPS_LOGS;
    return data.map(row => ({
      id:                  String(row.id),
      studentId:           String(row.student_id),
      time:                String(row.time ?? ''),
      tagTitle:            String(row.tag_title ?? ''),
      description:         String(row.description ?? ''),
      housePointsAwarded:  Number(row.house_points_awarded ?? 0),
    }));
  } catch {
    return LITTLE_STEPS_LOGS;
  }
}

export async function saveLittleStepsLog(log: LittleStepsLog, schoolId?: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    await supabase.from('little_steps_logs').insert({
      id:                   log.id,
      student_id:           log.studentId,
      time:                 log.time,
      tag_title:            log.tagTitle,
      description:          log.description,
      house_points_awarded: log.housePointsAwarded,
      school_id:            schoolId,
    });
  } catch { /* ignore */ }
}
