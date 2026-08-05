import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App'
import About from './pages/About'
import PrivacyPolicy from './pages/PrivacyPolicy'
import TermsOfService from './pages/TermsOfService'
import Contact from './pages/Contact'
import RBIPolicy2026 from './pages/Blog/RBIPolicy2026'
import NEETCounselling2026 from './pages/Blog/NEETCounselling2026'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog/rbi-policy-2026" element={<RBIPolicy2026 />} />
        <Route path="/blog/neet-counselling-2026" element={<NEETCounselling2026 />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)