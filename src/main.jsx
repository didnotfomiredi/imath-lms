import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './cabinet.css'
import App from './App.jsx'
import AppProvider from './context/AppProvider.jsx'
import StoreProvider from './store/StoreProvider.jsx'
import AuthProvider from './auth/AuthProvider.jsx'
import ToastProvider from './toast/ToastProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <StoreProvider>
          <AuthProvider>
            <ToastProvider>
              <App />
            </ToastProvider>
          </AuthProvider>
        </StoreProvider>
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
)
