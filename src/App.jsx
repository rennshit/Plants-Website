import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Dashboard from './pages/Dashboard'
import PlantsList from './pages/PlantsList'
import AddPlant from './pages/AddPlant'
import EditPlant from './pages/EditPlant'
import PlantDetail from './pages/PlantDetail'
import GenerateQR from './pages/GenerateQR'
import PreviewQR from './pages/PreviewQR'
import About from './pages/About'
import NotFound from './pages/NotFound'
import { ensureSeeded } from './utils/storage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [pathname])
  return null
}

export default function App() {
  useEffect(() => {
    ensureSeeded()
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tanaman" element={<PlantsList />} />
          <Route path="/tambah" element={<AddPlant />} />
          <Route path="/edit/:id" element={<EditPlant />} />
          <Route path="/plant/:id" element={<PlantDetail />} />
          <Route path="/generate-qr" element={<GenerateQR />} />
          <Route path="/preview-qr" element={<PreviewQR />} />
          <Route path="/tentang" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
