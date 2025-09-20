import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { ThemeProvider } from './ThemeProvider.jsx'
import Login from './pages/Login/index.jsx'
import theme from './theme/theme.js';
import { ThemeProvider, createTheme } from "@mui/material/styles";
import { CssBaseline } from '@mui/material'
import "./index.css"

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <ThemeProvider theme={theme}>

      <CssBaseline />
      
      <Login />
    </ThemeProvider>
  </StrictMode>,
)