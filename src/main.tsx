import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import App from './App';
import { isStill } from './lib/motion';
import './styles/site.css';
import './styles/pages.css';

if (isStill) document.documentElement.classList.add('still');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
      <Analytics />
    </BrowserRouter>
  </React.StrictMode>,
);
