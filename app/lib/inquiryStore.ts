import type { AdmissionInquiry } from './types';
import { getInquiries as dbGet, saveInquiry as dbSave } from './db/inquiries';

export async function getInquiries(schoolId?: string): Promise<AdmissionInquiry[]> {
  return dbGet(schoolId);
}

export async function saveInquiry(inquiry: AdmissionInquiry, schoolId?: string): Promise<void> {
  return dbSave(inquiry, schoolId);
}
