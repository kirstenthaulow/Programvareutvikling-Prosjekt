import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Login from './login.tsx'
import CourcesPage from './courcesPage.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Login></Login>
    <CourcesPage />
  </StrictMode>,
)
