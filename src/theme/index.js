import { createTheme } from '@mui/material/styles';

const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === 'dark'
      ? {
          primary: { main: '#00b894', light: '#55efc4', dark: '#00a085' },
          secondary: { main: '#6c5ce7', light: '#a29bfe', dark: '#5849be' },
          background: { default: '#0d1117', paper: '#161b22' },
        }
      : {
          primary: { main: '#00a085', light: '#00b894', dark: '#008f78' },
          secondary: { main: '#5849be', light: '#6c5ce7', dark: '#4a3da3' },
          background: { default: '#f5f5f5', paper: '#ffffff' },
        }),
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: { fontWeight: 600 },
  },
  shape: { borderRadius: 8 },
});


export function getTheme(mode = 'dark') {
  return createTheme(getDesignTokens(mode));
}

/** Tema por defecto (oscuro) para compatibilidad */
export const theme = getTheme('dark');
