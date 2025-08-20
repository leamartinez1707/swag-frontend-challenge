import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'
import './CartButton.css'

interface CartButtonProps {
  variant?: 'header' | 'floating' | 'inline'
  className?: string
}

const CartButton = ({ variant = 'inline', className = '' }: CartButtonProps) => {
  const { totalItems, totalPrice } = useCart()

  if (variant === 'floating') {
    return (
      <Link to="/cart" className={`cart-button floating ${className}`}>
        <span className="material-icons">shopping_cart</span>
        {totalItems > 0 && (
          <span className="cart-badge">{totalItems}</span>
        )}
      </Link>
    )
  }

  if (variant === 'header') {
    return (
      <Link to="/cart" className={`cart-button header ${className}`}>
        <span className="material-icons">shopping_cart</span>
        <span className="cart-text">
          Carrito ({totalItems})
        </span>
        {totalItems > 0 && (
          <span className="cart-badge">{totalItems}</span>
        )}
      </Link>
    )
  }

  return (
    <Link to="/cart" className={`cart-button inline ${className}`}>
      <span className="material-icons">shopping_cart</span>
      <span className="cart-text">
        Ver carrito ({totalItems})
      </span>
      {totalPrice > 0 && (
        <span className="cart-price">
          ${totalPrice.toLocaleString()}
        </span>
      )}
    </Link>
  )
}

export default CartButton
