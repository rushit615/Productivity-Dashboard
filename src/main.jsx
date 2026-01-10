import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import FullPageContext from './context/FullPageContext.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FullPageContext>
    <App />
    </FullPageContext>
  </StrictMode>,
)
