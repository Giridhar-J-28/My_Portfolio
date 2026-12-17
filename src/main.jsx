import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// The heartbeat loader (in index.html) beats at least twice, then lifts once the page has loaded.
const minBeat = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 200 : 2200;
const loaded = document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => window.addEventListener('load', r, { once: true }));
Promise.all([loaded, new Promise((r) => setTimeout(r, minBeat))]).then(() => {
  const loader = document.getElementById('loader');
  document.documentElement.classList.remove('is-loading');
  window.dispatchEvent(new Event('app:ready'));
  loader?.classList.add('is-done');
  setTimeout(() => loader?.remove(), 700);
});
