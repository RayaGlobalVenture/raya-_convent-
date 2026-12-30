import { supabase, isSupabaseConfigured } from '../supabase';
import { DEFAULT_SCHOOLS, type SchoolConfig } from '../schoolConfig';

function mapFromDb(row: Record<string, unknown>): SchoolConfig {
  return {
    id:            String(row.id),
    name:          String(row.name),
    shortName:     String(row.short_name),
    shortSubtitle: String(row.short_subtitle),
    tagline:       String(row.tagline),
    estYear:       Number(row.est_year),
    logoBase64:    row.logo_base64 ? String(row.logo_base64) : undefined,
    contact: {
      phone:     String(row.phone),
      email:     String(row.email),
      address:   String(row.address),
      mapsQuery: String(row.maps_query ?? ''),
    },
    branding: {
      primaryColor: String(row.primary_color),
      accentColor:  String(row.accent_color),
    },
    stats: {
      studentsEnrolled: String(row.students_enrolled),
      teachingStaff:    String(row.teaching_staff),
      classesOffered:   String(row.classes_offered),
      houseTeams:       String(row.house_teams),
    },
    examHallLabel: String(row.exam_hall_label),
  };
}

export async function getSchools(): Promise<SchoolConfig[]> {
  if (!isSupabaseConfigured) return DEFAULT_SCHOOLS;
  try {
    const { data, error } = await supabase
      .from('schools')
      .select('*')
      .order('created_at', { ascending: true });
    if (error || !data || data.length === 0) return DEFAULT_SCHOOLS;
    return data.map(mapFromDb);
  } catch {
    return DEFAULT_SCHOOLS;
  }
}

export async function saveSchool(config: SchoolConfig): Promise<void> {
  if (!isSupabaseConfigured) return;
  try {
    await supabase.from('schools').upsert({
      id:                config.id,
      name:              config.name,
      short_name:        config.shortName,
      short_subtitle:    config.shortSubtitle,
      tagline:           config.tagline,
      est_year:          config.estYear,
      logo_base64:       config.logoBase64 ?? null,
      phone:             config.contact.phone,
      email:             config.contact.email,
      address:           config.contact.address,
      maps_query:        config.contact.mapsQuery,
      primary_color:     config.branding.primaryColor,
      accent_color:      config.branding.accentColor,
      students_enrolled: config.stats.studentsEnrolled,
      teaching_staff:    config.stats.teachingStaff,
      classes_offered:   config.stats.classesOffered,
      house_teams:       config.stats.houseTeams,
      exam_hall_label:   config.examHallLabel,
    }, { onConflict: 'id' });

    // create an admin account for this school (default password = phone number)
    await supabase.from('users').upsert({
      id:        `admin-${config.id}`,
      name:      `Admin — ${config.shortName}`,
      role:      'ADMIN',
      phone:     config.contact.phone,
      email:     config.contact.email,
      subtitle:  `Principal · ${config.name}`,
      school_id: config.id,
      password:  config.contact.phone,
    }, { onConflict: 'id' });
  } catch { /* silent fail */ }
}
