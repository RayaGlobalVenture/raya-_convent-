import type { AdmissionInquiry } from './types';
import { ADMISSION_INQUIRIES } from './dummyData';

const KEY = 'st_marys_inquiries';

export function getInquiries(): AdmissionInquiry[] {
  if (typeof window === 'undefined') return ADMISSION_INQUIRIES;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) {
      localStorage.setItem(KEY, JSON.stringify(ADMISSION_INQUIRIES));
      return ADMISSION_INQUIRIES;
    }
    return JSON.parse(raw) as AdmissionInquiry[];
  } catch {
    return ADMISSION_INQUIRIES;
  }
}

export function saveInquiry(inquiry: AdmissionInquiry): void {
  if (typeof window === 'undefined') return;
  try {
    const current = getInquiries();
    localStorage.setItem(KEY, JSON.stringify([inquiry, ...current]));
  } catch {
    // ignore storage errors
  }
}
