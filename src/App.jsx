import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ListingPage from './pages/ListingPage'
import BagPage from './pages/BagPage'
import CouponsPage from './pages/CouponsPage'
import CheckoutPage from './pages/CheckoutPage'
import SuccessPage from './pages/SuccessPage'
import { BagProvider, useBag } from './state/BagContext'

function AppContent() {
  const location = useLocation()
  const { itemCount } = useBag()

  return (
    <div className="app-shell">
      <Header bagCount={itemCount} />
      <main className="page-content">
        <div className="route-transition" key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<ListingPage />} />
            <Route path="/bag" element={<BagPage />} />
            <Route path="/coupons" element={<CouponsPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/success" element={<SuccessPage />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return <BagProvider><AppContent /></BagProvider>
}

export default App
