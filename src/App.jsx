import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import DashboardPage from './pages/DashboardPage'
import TechnologiesPage from './pages/TechnologiesPage'
import AutomotivePage from './pages/AutomotivePage'
import BrandsPage from './pages/BrandsPage'
import PeoplePage from './pages/PeoplePage'
import HistoryPage from './pages/HistoryPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <LanguageProvider>
      <div className="app-root">
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/technologies" element={<TechnologiesPage />} />
          <Route path="/automotive" element={<AutomotivePage />} />
          <Route path="/brands" element={<BrandsPage />} />
          <Route path="/people" element={<PeoplePage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
        <Footer />
      </div>
    </LanguageProvider>
  )
}
