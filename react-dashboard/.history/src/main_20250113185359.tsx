import { ThemeProvider } from "@mui/icons-material/style"
import App from './App.tsx'

import theme from './theme.ts'

ReactDom.createRoot(document.getElementById('root') as HTMLElement).render(
  <ThemeProvider theme={theme}>
    <App />
  </ThemeProvider>

);
