import '@fontsource-variable/montserrat';
import '@fontsource-variable/plus-jakarta-sans';
// Usada só na textura do couro do saco (SacoDePancada/texturaCouro), não na UI.
import '@fontsource-variable/big-shoulders-display';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
