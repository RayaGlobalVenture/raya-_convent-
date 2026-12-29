'use client';

import { useEffect } from 'react';
import { useSchool } from '../context/SchoolContext';

export function BrandingSync() {
  const { school } = useSchool();

  useEffect(() => {
    document.title = `SchoolHive · ${school.name}`;
    document.documentElement.style.setProperty('--school-primary', school.branding.primaryColor);
    document.documentElement.style.setProperty('--school-accent', school.branding.accentColor);
  }, [school]);

  return null;
}
