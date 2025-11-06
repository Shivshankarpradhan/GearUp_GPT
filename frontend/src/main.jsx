import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ResumeProvider } from './context/ResumeContext.jsx'
import './sdf.js' // 👈 Import i18n configuration here (important!)

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <ResumeProvider>
      <App />
    </ResumeProvider>
  </BrowserRouter>
)
