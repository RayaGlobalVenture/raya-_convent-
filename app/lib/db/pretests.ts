import { supabase, isSupabaseConfigured } from '../supabase';
import { PRE_TEST_RECORDS } from '../dummyData';
import type { PreTestRecord } from '../types';

function mapFromDb(row: Record<string, unknown>): PreTestRecord {
  return {
    id:             String(row.id),
    candidateName:  String(row.candidate_name),
    category:       (row.category as PreTestRecord['category']) ?? 'STUDENT',
    applyingFor:    String(row.applying_for ?? ''),
    iqScore:        Number(row.iq_score ?? 0),
    fitnessStatus:  (row.fitness_status as PreTestRecord['fitnessStatus']) ?? 'Fit (Cleared)',
    result:         (row.result as PreTestRecord['result']) ?? 'PASSED',
    scheduledDate:  String(row.scheduled_date ?? ''),
    testCategory:   row.test_category as PreTestRecord['testCategory'],
  };
}

export async function getPreTestRecords(schoolId?: string): Promise<PreTestRecord[]> {
  if (!isSupabaseConfigured) return PRE_TEST_RECORDS;
  try {
    const { data, error } = await supabase.from('pre_test_records').select('*').order('id', { ascending: true });
    if (error || !data) return PRE_TEST_RECORDS;
    return data.map(mapFromDb);
  } catch {
    return PRE_TEST_RECORDS;
  }
}

export async function savePreTestRecord(record: PreTestRecord, schoolId?: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    await supabase.from('pre_test_records').upsert({
      id:              record.id,
      candidate_name:  record.candidateName,
      category:        record.category,
      applying_for:    record.applyingFor,
      iq_score:        record.iqScore,
      fitness_status:  record.fitnessStatus,
      result:          record.result,
      scheduled_date:  record.scheduledDate,
      test_category:   record.testCategory,
      school_id:       schoolId,
    });
  } catch { /* ignore */ }
}
