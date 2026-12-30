'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { DEFAULT_SCHOOLS, type SchoolConfig } from '../lib/schoolConfig';
import { getSchools, saveSchool } from '../lib/db/schools';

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

    // restore active school from localStorage (fast, no network)
    const savedId = localStorage.getItem('schoolhive_active_school');
    if (savedId) setActiveId(savedId);

    // load school list from Supabase (falls back to DEFAULT_SCHOOLS on error)
    getSchools().then(loaded => setSchools(loaded));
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
    setSchools(prev => [...prev, config]);
    saveSchool(config); // persist to Supabase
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
