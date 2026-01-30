import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from '@emotion/react'
import theme from './theme.ts'

ReactDom.createRoot(document.getElementById('root') as HTMLElement).render(
 <ThemeProvider theme={theme}>
   <App />
    
 </ThemeProvider>
  <,
)
