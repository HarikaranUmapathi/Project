import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AmazonApp from './AmazonWebsite/AmazonApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AmazonApp />
  </StrictMode>,
)
