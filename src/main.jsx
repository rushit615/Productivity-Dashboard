import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import FullPageContext from './context/FullPageContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import './theme.css'; // Import your global themes file

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
    <FullPageContext>
    <App />
    </FullPageContext></ThemeProvider>
  </StrictMode>,
)
