// packages
import React, { createContext, useContext, useEffect, useState } from 'react';
// api
import { getAppData, setAppData } from '../api/storage';

interface AppProviderProps {
  children: React.ReactNode;
}

interface AppContextType {
  value: string;
  setValue: (value: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (context === undefined || context === null) {
    throw new Error('useApp must be used within a AppProvider');
  }
  return context;
}

export const AppProvider = ({ children }: AppProviderProps): React.ReactElement => {
  // states
  const [value, setValueState] = useState('');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let active = true;

    getAppData<string>('exampleValue').then((saved) => {
      if (active && saved !== null) setValueState(saved);
    }).finally(() => {
      if (active) setReady(true);
    });

    return () => { active = false; };
  }, []);

  async function setValue(nextValue: string) {
    setValueState(nextValue);
    await setAppData(nextValue, 'exampleValue');
  }

  if (!ready) {
    return <div className='loading'>Loading…</div>;
  }

  return (
    <AppContext.Provider value={{ value, setValue }}>
      {children}
    </AppContext.Provider>
  );
}

export default AppContext;