import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Eintrag der früheren Besuchsstatistik aus dem Browser wiederkehrender Besucher löschen
try {
  localStorage.removeItem('manosoftware_analytics')
} catch {
  // Lokaler Speicher ist gesperrt: nichts zu löschen
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
