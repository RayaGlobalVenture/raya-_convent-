'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { DEFAULT_SCHOOLS, type SchoolConfig } from '../lib/schoolConfig';

interface SchoolContextValue {
  school: SchoolConfig;
  schools: SchoolConfig[];
  setActiveSchool: (id: string) => void;
  addSchool: (config: SchoolConfig) => void;
}

const SchoolContext = createContext<SchoolContextValue>({
  school: DEFAULT_SCHOOLS[0],
  schools: DEFAULT_SCHOOLS,
  setActiveSchool: () => {},
  addSchool: () => {},
});

export function SchoolProvider({ children }: { children: React.ReactNode }) {
  const [schools, setSchools] = useState<SchoolConfig[]>(DEFAULT_SCHOOLS);
  const [activeId, setActiveId] = useState<string>(DEFAULT_SCHOOLS[0].id);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const rawCustom = localStorage.getItem('schoolhive_schools');
    let customSchools: SchoolConfig[] = [];
    if (rawCustom) {
      try { customSchools = JSON.parse(rawCustom) as SchoolConfig[]; } catch { /* ignore */ }
    }
    if (customSchools.length > 0) {
      setSchools([...DEFAULT_SCHOOLS, ...customSchools]);
    }

    const savedId = localStorage.getItem('schoolhive_active_school');
    if (savedId) setActiveId(savedId);
  }, []);

  const school = schools.find(s => s.id === activeId) ?? schools[0];

  function setActiveSchool(id: string) {
    setActiveId(id);
    if (typeof window !== 'undefined') {
      localStorage.setItem('schoolhive_active_school', id);
    }
  }

  function addSchool(config: SchoolConfig) {
    if (schools.some(s => s.id === config.id)) return;
    const updated = [...schools, config];
    setSchools(updated);
    if (typeof window !== 'undefined') {
      const custom = updated.filter(s => !DEFAULT_SCHOOLS.find(d => d.id === s.id));
      localStorage.setItem('schoolhive_schools', JSON.stringify(custom));
    }
  }

  return (
    <SchoolContext.Provider value={{ school, schools, setActiveSchool, addSchool }}>
      {children}
    </SchoolContext.Provider>
  );
}

export function useSchool() {
  return useContext(SchoolContext);
}
