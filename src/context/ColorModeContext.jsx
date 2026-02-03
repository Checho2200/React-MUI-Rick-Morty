import * as React from 'react';

const STORAGE_KEY = 'rym-color-mode';

function getInitialMode() {
  try {
    return (typeof window !== 'undefined' && localStorage.getItem(STORAGE_KEY)) || 'dark';
  } catch {
    return 'dark';
  }
}

const ColorModeContext = React.createContext({
  mode: 'dark',
  toggleColorMode: () => {},
});

export function ColorModeProvider({ children }) {
  const [mode, setMode] = React.useState(getInitialMode);

  React.useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {}
  }, [mode]);

  const toggleColorMode = React.useCallback(() => {
    setMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const value = React.useMemo(() => ({ mode, toggleColorMode }), [mode, toggleColorMode]);

  return (
    <ColorModeContext.Provider value={value}>
      {children}
    </ColorModeContext.Provider>
  );
}

export function useColorMode() {
  const ctx = React.useContext(ColorModeContext);
  if (!ctx) throw new Error('useColorMode must be used within ColorModeProvider');
  return ctx;
}
