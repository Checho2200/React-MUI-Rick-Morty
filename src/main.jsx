import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { getTheme } from './theme'
import { ColorModeProvider, useColorMode } from './context/ColorModeContext'
import './index.css'
import App from './App.jsx'

function ThemeWrapper({ children }) {
  const { mode } = useColorMode()
  return (
    <ThemeProvider theme={getTheme(mode)}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ColorModeProvider>
      <ThemeWrapper>
        <App />
      </ThemeWrapper>
    </ColorModeProvider>
  </StrictMode>,
)
