import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Import stacks-kit styles
import 'stacks-kit/styles.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
