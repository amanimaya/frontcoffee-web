import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app';
import { validateApiConfig } from './api/config';
import './shared/styles/global.css';

validateApiConfig();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
