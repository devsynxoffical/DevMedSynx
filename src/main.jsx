import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// Pages are pre-rendered to HTML at build time; hydrate them when present.
if (container.hasChildNodes()) {
  hydrateRoot(container, app, { onRecoverableError: () => {} })
} else {
  createRoot(container).render(app)
}
