import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { SettingsProvider }   from './context/SettingsContext.jsx';
import { AuthProvider }       from './context/AuthContext.jsx';
import { DashboardProvider }  from './context/DashboardContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SettingsProvider>
      <AuthProvider>
        <DashboardProvider>
          <App />
        </DashboardProvider>
      </AuthProvider>
    </SettingsProvider>
  </StrictMode>,
);
