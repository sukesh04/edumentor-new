import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/style.css';
import { AuthProvider } from './contexts/AuthContext';

const rootEl = document.getElementById('root') || document.body.appendChild(document.createElement('div'));
if (!rootEl.id) rootEl.id = 'root';

createRoot(rootEl).render(
  <React.StrictMode>
    <AuthProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AuthProvider>
  </React.StrictMode>
);
