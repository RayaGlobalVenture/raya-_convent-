export interface SchoolConfig {
  id: string;
  name: string;
  shortName: string;
  shortSubtitle: string;
  tagline: string;
  estYear: number;
  logoBase64?: string;
  contact: {
    phone: string;
    email: string;
    address: string;
    mapsQuery: string;
  };
  branding: {
    primaryColor: string;
    accentColor: string;
  };
  stats: {
    studentsEnrolled: string;
    teachingStaff: string;
    classesOffered: string;
    houseTeams: string;
  };
  examHallLabel: string;
  admissionPrefix?: string;
}

export function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export const DEFAULT_SCHOOLS: SchoolConfig[] = [
  {
    id: 'stmarys',
    name: "St. Mary's Convent & Primary School",
    shortName: "St. Mary's",
    shortSubtitle: 'Convent School',
    tagline: 'Light to Enlighten',
    estYear: 1998,
    contact: {
      phone: '+91 90000 11111',
      email: 'admin@stmarys.edu.in',
      address: 'Sector 12, New Delhi — 110001',
      mapsQuery: 'Sector+12,+New+Delhi,+Delhi',
    },
    branding: {
      primaryColor: '#172554',
      accentColor: '#fbbf24',
    },
    stats: {
      studentsEnrolled: '500+',
      teachingStaff: '30+',
      classesOffered: 'Nursery–5',
      houseTeams: '4',
    },
    examHallLabel: "St. Mary's Main Hall",
    admissionPrefix: 'STM',
  },
  {
    id: 'holy-cross',
    name: 'Holy Cross High School',
    shortName: 'Holy Cross',
    shortSubtitle: 'High School',
    tagline: 'Faith, Knowledge, Service',
    estYear: 1962,
    contact: {
      phone: '+91 98400 22222',
      email: 'admin@holycross.edu.in',
      address: 'Anna Nagar West, Chennai — 600040',
      mapsQuery: 'Anna+Nagar+West,+Chennai,+Tamil+Nadu',
    },
    branding: {
      primaryColor: '#14532d',
      accentColor: '#86efac',
    },
    stats: {
      studentsEnrolled: '800+',
      teachingStaff: '52+',
      classesOffered: 'LKG–Class 10',
      houseTeams: '4',
    },
    examHallLabel: 'Holy Cross Main Auditorium',
    admissionPrefix: 'HC',
  },
  {
    id: 'delhi-public',
    name: 'Delhi Public School, Sector 45',
    shortName: 'DPS Sector 45',
    shortSubtitle: 'Senior Secondary',
    tagline: 'Service Before Self',
    estYear: 1983,
    contact: {
      phone: '+91 98100 33333',
      email: 'principal@dpssector45.edu.in',
      address: 'Sector 45, Gurugram — 122003',
      mapsQuery: 'Sector+45,+Gurugram,+Haryana',
    },
    branding: {
      primaryColor: '#4c1d95',
      accentColor: '#c4b5fd',
    },
    stats: {
      studentsEnrolled: '2400+',
      teachingStaff: '130+',
      classesOffered: 'Nursery–Class 12',
      houseTeams: '6',
    },
    examHallLabel: 'DPS Sector 45 Examination Centre',
    admissionPrefix: 'DPS',
  },
  {
    id: 'shri-vivekananda',
    name: 'Shri Vivekananda Vidyalaya',
    shortName: 'SVV Pune',
    shortSubtitle: 'Vidyalaya',
    tagline: 'Arise, Awake, Achieve',
    estYear: 2001,
    contact: {
      phone: '+91 98220 44444',
      email: 'office@svvpune.edu.in',
      address: 'FC Road, Shivajinagar, Pune — 411004',
      mapsQuery: 'FC+Road,+Shivajinagar,+Pune,+Maharashtra',
    },
    branding: {
      primaryColor: '#7c2d12',
      accentColor: '#fdba74',
    },
    stats: {
      studentsEnrolled: '650+',
      teachingStaff: '45+',
      classesOffered: 'Nursery–Class 8',
      houseTeams: '4',
    },
    examHallLabel: 'SVV Main Hall, FC Road',
    admissionPrefix: 'SVV',
  },
];
