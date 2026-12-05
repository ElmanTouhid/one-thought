import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Find the React container and render the app with development checks enabled.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Show the main application. */}
    <App />
  </StrictMode>,
)
