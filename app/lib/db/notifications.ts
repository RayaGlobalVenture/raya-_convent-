import { supabase, isSupabaseConfigured } from '../supabase';
import { ADMIN_NOTIFICATIONS } from '../dummyData';
import type { AdminNotification } from '../types';

function mapFromDb(row: Record<string, unknown>): AdminNotification {
  return {
    id:          String(row.id),
    title:       String(row.title),
    message:     String(row.message ?? ''),
    audience:    (row.audience as AdminNotification['audience']) ?? 'ALL_PARENTS',
    targetClass: row.target_class ? String(row.target_class) : undefined,
    priority:    (row.priority as AdminNotification['priority']) ?? 'Normal',
    sentAt:      String(row.sent_at ?? ''),
    status:      'Sent',
  };
}

export async function getNotifications(schoolId?: string): Promise<AdminNotification[]> {
  if (!isSupabaseConfigured) return ADMIN_NOTIFICATIONS;
  try {
    const { data, error } = await supabase.from('admin_notifications').select('*').order('id', { ascending: true });
    if (error || !data) return ADMIN_NOTIFICATIONS;
    return data.map(mapFromDb);
  } catch {
    return ADMIN_NOTIFICATIONS;
  }
}

export async function saveNotification(n: AdminNotification, schoolId?: string): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    await supabase.from('admin_notifications').insert({
      id:           n.id,
      title:        n.title,
      message:      n.message,
      audience:     n.audience,
      target_class: n.targetClass,
      priority:     n.priority,
      sent_at:      n.sentAt,
      status:       n.status,
      school_id:    schoolId,
    });
  } catch { /* ignore */ }
}
