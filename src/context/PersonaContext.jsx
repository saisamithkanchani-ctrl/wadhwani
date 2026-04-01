import React, { createContext, useState, useEffect, useContext } from 'react';

const PersonaContext = createContext();

export const PersonaProvider = ({ children }) => {
  // Can be 'farmer', 'worker', or 'vendor'
  const [persona, setPersona] = useState('farmer');

  // Update theme data attribute on body when persona changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', persona);
  }, [persona]);

  return (
    <PersonaContext.Provider value={{ persona, setPersona }}>
      {children}
    </PersonaContext.Provider>
  );
};

export const usePersona = () => useContext(PersonaContext);
