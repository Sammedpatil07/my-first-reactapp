import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Home from './Home.jsx'
// import 'bootstrap/dist/css/bootstrap.main.css' //to import bootstrap //npm install 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Home/>
  </StrictMode>,
)
