import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import './index.css'
import SandanHome  from './pages/SandanHome'
import AgendAIPage from './pages/AgendAIPage'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Página principal Sandan */}
        <Route path="/" element={<SandanHome />} />

        {/* Producto: AgendAI */}
        <Route path="/agendai" element={<AgendAIPage />} />
      </Routes>
    </BrowserRouter>
  )
}
