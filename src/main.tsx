import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/noto-sans-jp';
import '@fontsource-variable/jetbrains-mono';
import { App } from './App';
import { readUrlOptions } from './state/url';
import './styles.css';

// Read URL options before React renders so the passphrase leaves the address bar immediately
const opts = readUrlOptions();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App opts={opts} />
  </StrictMode>,
);
