import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/wdth.css'
import './styles.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

/* A built page arrives already drawn, and React takes it over as it is.
   In development the page starts empty and React draws it. */
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
