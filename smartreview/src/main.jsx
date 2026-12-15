import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { BusinessProvider } from './hooks/useBusinesses';
import './styles/base.css';
import './styles/landing.css';
import './styles/feedback.css';
import './styles/admin.css';
import './styles/print.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <BusinessProvider>
        <App />
      </BusinessProvider>
    </BrowserRouter>
  </StrictMode>,
);
