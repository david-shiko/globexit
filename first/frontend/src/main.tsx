import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.js'

const rootElem = document.getElementById('root');
if (!rootElem) throw new Error('Root element not found');
const rootContainer = createRoot(rootElem);
rootContainer.render(
  <StrictMode>
    <App />
  </StrictMode>,
)
