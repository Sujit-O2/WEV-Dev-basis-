import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// importing App
import App from './App'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
createRoot(document.getElementById('root')).render(
  <StrictMode>

   <App/>
  </StrictMode>,
)
