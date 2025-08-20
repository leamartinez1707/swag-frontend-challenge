import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import { useToast } from '../contexts/ToastProvider'
import { formatPrice } from '../utils'
import './Cart.css'

const Cart = () => {
  const { items, totalItems, totalPrice, updateQuantity, removeItem, clearCart } = useCart()
  const { showToast } = useToast()

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId)
      return
    }
    updateQuantity(productId, newQuantity)
    showToast('Cantidad actualizada', 'success')
  }

  const handleRemoveItem = (productId: number) => {
    const item = items.find(item => item.id === productId)
    removeItem(productId)
    showToast(`${item?.name} eliminado del carrito`, 'success')
  }

  const handleClearCart = () => {
    if (window.confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
      clearCart()
      showToast('Carrito vaciado', 'success')
    }
  }

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-header">
            <h1 className="h2">Mi Carrito</h1>
            <Link to="/" className="back-link l1">
              <span className="material-icons">arrow_back</span>
              Seguir comprando
            </Link>
          </div>

          <div className="empty-cart">
            <div className="empty-cart-content">
              <span className="material-icons empty-icon">shopping_cart</span>
              <h2 className="h3">Tu carrito está vacío</h2>
              <p className="p1">¡Agrega algunos productos increíbles a tu carrito!</p>
              <Link to="/" className="btn btn-primary cta1">
                <span className="material-icons">storefront</span>
                Explorar productos
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1 className="h2">Mi Carrito ({totalItems} {totalItems === 1 ? 'producto' : 'productos'})</h1>
          <Link to="/" className="back-link l1">
            <span className="material-icons">arrow_back</span>
            Seguir comprando
          </Link>
        </div>

        <div className="cart-content">
          <div className="cart-items">
            {items.map((item) => (
              <div key={`${item.id}-${item.selectedColor}-${item.selectedSize}`} className="cart-item">
                <div className="item-image">
                  <div className="image-placeholder">
                    <span className="material-icons">image</span>
                  </div>
                </div>

                <div className="item-details">
                  <div className="item-info">
                    <h3 className="item-name p1-medium">
                      <Link to={`/product/${item.id}`} className="item-link">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="item-sku l1">SKU: {item.sku}</p>
                    
                    {/* Variants */}
                    <div className="item-variants">
                      {item.selectedColor && (
                        <span className="variant-tag">
                          <span className="material-icons">palette</span>
                          {item.selectedColor}
                        </span>
                      )}
                      {item.selectedSize && (
                        <span className="variant-tag">
                          <span className="material-icons">straighten</span>
                          {item.selectedSize}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="item-price">
                    <span className="unit-price l1">
                      {formatPrice(item.unitPrice)} c/u
                    </span>
                    <span className="total-price p1-medium">
                      {formatPrice(item.totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="item-actions">
                  <div className="quantity-controls">
                    <button 
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                      className="quantity-btn"
                      disabled={item.quantity <= 1}
                    >
                      <span className="material-icons">remove</span>
                    </button>
                    <span className="quantity-display">{item.quantity}</span>
                    <button 
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                      className="quantity-btn"
                      disabled={item.quantity >= item.stock}
                    >
                      <span className="material-icons">add</span>
                    </button>
                  </div>

                  <button 
                    onClick={() => handleRemoveItem(item.id)}
                    className="remove-btn"
                    title="Eliminar del carrito"
                  >
                    <span className="material-icons">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="summary-card">
              <h3 className="summary-title p1-medium">Resumen del pedido</h3>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span className="summary-label l1">Productos ({totalItems})</span>
                  <span className="summary-value l1">{formatPrice(totalPrice)}</span>
                </div>
                
                <div className="summary-row">
                  <span className="summary-label l1">Envío</span>
                  <span className="summary-value l1">
                    {totalPrice >= 50000 ? 'Gratis' : formatPrice(5000)}
                  </span>
                </div>
                
                <div className="summary-row total-row">
                  <span className="summary-label p1-medium">Total</span>
                  <span className="summary-total h3">
                    {formatPrice(totalPrice >= 50000 ? totalPrice : totalPrice + 5000)}
                  </span>
                </div>
              </div>

              <div className="summary-actions">
                <button className="btn btn-primary cta1 checkout-btn">
                  <span className="material-icons">payment</span>
                  Proceder al pago
                </button>
                
                <button 
                  className="btn btn-secondary cta1"
                  onClick={handleClearCart}
                >
                  <span className="material-icons">clear_all</span>
                  Vaciar carrito
                </button>
              </div>

              {totalPrice < 50000 && (
                <div className="shipping-notice">
                  <span className="material-icons">local_shipping</span>
                  <span className="l1">
                    Agrega {formatPrice(50000 - totalPrice)} más para envío gratis
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart
