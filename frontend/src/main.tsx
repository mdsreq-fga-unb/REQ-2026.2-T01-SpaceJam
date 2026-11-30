import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './features/treinos/EstadoTreinoCores.css'
import App from './App.tsx'
import './components/NavegacaoV2.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
