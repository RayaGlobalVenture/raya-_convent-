import { supabase, isSupabaseConfigured } from '../supabase';
import { STUDENT_FEES, STAFF_SALARIES } from '../dummyData';
import type { StudentFeeRow, StaffSalaryRow } from '../types';

function mapFeeFromDb(row: Record<string, unknown>): StudentFeeRow {
  return {
    id:             String(row.id),
    studentName:    String(row.student_name ?? ''),
    className:      String(row.class_name ?? ''),
    totalFees:      Number(row.total_fees ?? 0),
    pendingAmount:  Number(row.pending_amount ?? 0),
    status:         (row.status as StudentFeeRow['status']) ?? 'PENDING',
  };
}

function mapSalaryFromDb(row: Record<string, unknown>): StaffSalaryRow {
  return {
    id:             String(row.id),
    staffName:      String(row.staff_name ?? ''),
    role:           String(row.role ?? ''),
    monthlySalary:  Number(row.monthly_salary ?? 0),
    paymentDate:    String(row.payment_date ?? ''),
    status:         (row.status as StaffSalaryRow['status']) ?? 'PENDING',
  };
}

export async function getStudentFees(schoolId?: string): Promise<StudentFeeRow[]> {
  if (!isSupabaseConfigured) return STUDENT_FEES;
  try {
    const { data, error } = await supabase.from('student_fees').select('*').order('id', { ascending: true });
    if (error || !data) return STUDENT_FEES;
    return data.map(mapFeeFromDb);
  } catch {
    return STUDENT_FEES;
  }
}

export async function getStaffSalaries(schoolId?: string): Promise<StaffSalaryRow[]> {
  if (!isSupabaseConfigured) return STAFF_SALARIES;
  try {
    const { data, error } = await supabase.from('staff_salaries').select('*').order('id', { ascending: true });
    if (error || !data) return STAFF_SALARIES;
    return data.map(mapSalaryFromDb);
  } catch {
    return STAFF_SALARIES;
  }
}

export async function updateFeeStatus(id: string, status: 'PAID' | 'PENDING'): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    await supabase.from('student_fees').update({ status }).eq('id', id);
  } catch { /* ignore */ }
}

export async function updateSalaryStatus(id: string, status: 'PAID' | 'PENDING'): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    await supabase.from('staff_salaries').update({ status }).eq('id', id);
  } catch { /* ignore */ }
}
