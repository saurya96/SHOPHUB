import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppLocal from './App.local.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppLocal />
  </StrictMode>,
)
