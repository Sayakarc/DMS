import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { Provider } from 'react-redux'
import { createTheme, CssBaseline, ThemeProvider } from '@mui/material'
import { store } from './app/store.ts'

const theme = createTheme({
  palette: {
    mode: 'light', 
    primary: { main: '#1976d2' },
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <CssBaseline>
        <App />
        </CssBaseline>

      </ThemeProvider>

    </Provider>
  </StrictMode>,
)
