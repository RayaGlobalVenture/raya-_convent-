import { supabase, isSupabaseConfigured } from '../supabase';
import { ADMISSION_INQUIRIES } from '../dummyData';
import type { AdmissionInquiry } from '../types';

function mapFromDb(row: Record<string, unknown>): AdmissionInquiry {
  return {
    id:             String(row.id),
    registrationId: row.registration_id ? String(row.registration_id) : undefined,
    childName:      String(row.child_name),
    applyingClass:  String(row.applying_class ?? ''),
    parentName:     String(row.parent_name),
    parentPhone:    String(row.parent_phone ?? ''),
    email:          row.email ? String(row.email) : undefined,
    locality:       row.locality ? String(row.locality) : undefined,
    source:         (row.source as AdmissionInquiry['source']) ?? 'Walk-in',
    interestLevel:  row.interest_level as AdmissionInquiry['interestLevel'],
    inquiryType:    row.inquiry_type as AdmissionInquiry['inquiryType'],
    examDate:       row.exam_date ? String(row.exam_date) : undefined,
    stage:          (row.stage as AdmissionInquiry['stage']) ?? 'NEW_INQUIRY',
    date:           String(row.date ?? ''),
    docsVerified:   Boolean(row.docs_verified),
  };
}

export async function getInquiries(schoolId?: string): Promise<AdmissionInquiry[]> {
  if (!isSupabaseConfigured) return ADMISSION_INQUIRIES;
  try {
    const { data, error } = await supabase.from('admission_inquiries').select('*').order('id', { ascending: true });
    if (error || !data) return ADMISSION_INQUIRIES;
    return data.map(mapFromDb);
  } catch {
    return ADMISSION_INQUIRIES;
  }
}

export async function saveInquiry(inquiry: AdmissionInquiry, schoolId?: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    await supabase.from('admission_inquiries').upsert({
      id:              inquiry.id,
      registration_id: inquiry.registrationId,
      child_name:      inquiry.childName,
      applying_class:  inquiry.applyingClass,
      parent_name:     inquiry.parentName,
      parent_phone:    inquiry.parentPhone,
      email:           inquiry.email,
      locality:        inquiry.locality,
      source:          inquiry.source,
      interest_level:  inquiry.interestLevel,
      inquiry_type:    inquiry.inquiryType,
      exam_date:       inquiry.examDate,
      stage:           inquiry.stage,
      date:            inquiry.date,
      docs_verified:   inquiry.docsVerified,
      school_id:       schoolId,
    });
  } catch {
    // fail silently — UI state already updated
  }
}

export async function updateInquiryStage(id: string, stage: AdmissionInquiry['stage']): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    await supabase.from('admission_inquiries').update({ stage }).eq('id', id);
  } catch { /* ignore */ }
}
