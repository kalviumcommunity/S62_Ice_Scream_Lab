import { useEffect } from 'react'
import { domMax, LazyMotion, MotionConfig } from 'motion/react'
import * as M from 'motion/react-m'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Footer from './components/Footer'
import Header from './components/Header'
import LabProvider from './components/LabProvider'
import Toaster from './components/Toaster'
import FlavorPage from './pages/FlavorPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import MakerPage from './pages/MakerPage'
import MixPage from './pages/MixPage'
import NotFoundPage from './pages/NotFoundPage'

function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) target.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <LabProvider>
      <LazyMotion features={domMax} strict>
        <MotionConfig reducedMotion="user">
          <div className="flex min-h-screen flex-col">
            <a href="#main" className="btn btn-primary sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-3">
              Skip to content
            </a>
            <Header />
            <main id="main" className="page flex-1 py-6">
              <M.div key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/flavor/:id" element={<FlavorPage />} />
                  <Route path="/flavor/:id/edit" element={<MixPage key="edit" />} />
                  <Route path="/mix" element={<MixPage key="new" />} />
                  <Route path="/lab" element={<MakerPage own />} />
                  <Route path="/maker/:handle" element={<MakerPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/signup" element={<Navigate to="/login" replace />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </M.div>
            </main>
            <Footer />
            <Toaster />
          </div>
        </MotionConfig>
      </LazyMotion>
    </LabProvider>
  )
}

export default App
