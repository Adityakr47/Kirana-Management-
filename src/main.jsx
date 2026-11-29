import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { verifySupabaseConnection } from './lib/supabase-verify';
import { AuthProvider } from './context/AuthContext';

if (import.meta.env.DEV) {
  verifySupabaseConnection().then((result) => {
    if (result.success) {
      console.log(`%c✓ ${result.message}`, 'color: #119447; font-weight: 500;');
    } else {
      console.warn(`%c⚠ ${result.message}`, 'color: #F59E0B; font-weight: 500;');
    }
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
