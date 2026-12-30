import { supabase, isSupabaseConfigured } from '../supabase';
import type { Role, User } from '../types';

export async function loginUser(
  phone: string,
  password: string,
  role: Role,
): Promise<User | null> {
  if (!isSupabaseConfigured) return null;
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('phone', phone.trim())
      .eq('password', password.trim())
      .eq('role', role)
      .single();
    if (error || !data) return null;
    return {
      id:       String(data.id),
      name:     String(data.name),
      role:     data.role as Role,
      phone:    String(data.phone ?? ''),
      email:    String(data.email ?? ''),
      subtitle: String(data.subtitle ?? ''),
      schoolId: data.school_id ? String(data.school_id) : undefined,
    };
  } catch {
    return null;
  }
}
