// main.jsx file

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Products from './products.jsx'


import App from './App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <App />
  <Products />
  </StrictMode>,
)
