import { createContext, useContext } from 'react';
import { useISS } from '../hooks/useISS.js';

const ISSContext = createContext(null);

export function ISSProvider({ children }) {
  const iss = useISS();
  return <ISSContext.Provider value={iss}>{children}</ISSContext.Provider>;
}

export function useISSContext() {
  const ctx = useContext(ISSContext);
  if (!ctx) throw new Error('useISSContext must be used within ISSProvider');
  return ctx;
}
