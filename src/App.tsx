import { Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorBoundary from './components/ErrorBoundary'
import CartButton from './components/CartButton'
import { CartProvider } from './contexts/CartContext'
import { ToastProvider } from './contexts/ToastProvider'
import { useCart } from './contexts/CartContext'
import './App.css'

// Lazy load components for better performance
const ProductList = lazy(() => import('./pages/ProductList'))
const ProductDetail = lazy(() => import('./pages/ProductDetail'))
const Cart = lazy(() => import('./pages/Cart'))

// Floating cart button component
const FloatingCartButton = () => {
  const { totalItems } = useCart()
  const location = useLocation()
  
  // Don't show floating button on cart page or if cart is empty
  if (totalItems === 0 || location.pathname === '/cart') return null
  
  return <CartButton variant="floating" />
}

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <CartProvider>
          <div className="App">
            <Header />
            <main>
              <Suspense fallback={<LoadingSpinner size="large" message="Cargando..." />}>
                <Routes>
                  <Route path="/" element={<ProductList />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                  <Route path="/cart" element={<Cart />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <FloatingCartButton />
          </div>
        </CartProvider>
      </ToastProvider>
    </ErrorBoundary>
  )
}

export default App