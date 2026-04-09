import React, { createContext, useContext, useState, useCallback } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [role, setRole] = useState('admin');
  const [page, setPage] = useState('dashboard');
  const [toasts, setToasts] = useState([]);
  const [modal, setModal] = useState(null);

  const toast = useCallback((msg, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500);
  }, []);

  const switchRole = useCallback((r) => {
    setRole(r);
    setPage('dashboard');
  }, []);

  return (
    <AppContext.Provider value={{ role, switchRole, page, setPage, toasts, toast, modal, setModal }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
