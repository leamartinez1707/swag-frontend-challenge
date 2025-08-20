import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { Product, CartItem } from '../types/Product'

interface CartState {
  items: CartItem[]
  totalItems: number
  totalPrice: number
}

interface CartContextType extends CartState {
  addItem: (product: Product, quantity: number, selectedColor?: string, selectedSize?: string) => void
  removeItem: (productId: number) => void
  updateQuantity: (productId: number, quantity: number) => void
  clearCart: () => void
}

const CartContext = createContext<CartContextType | undefined>(undefined)

type CartAction =
  | { type: 'ADD_ITEM'; payload: { product: Product; quantity: number; selectedColor?: string; selectedSize?: string } }
  | { type: 'REMOVE_ITEM'; payload: number }
  | { type: 'UPDATE_QUANTITY'; payload: { productId: number; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'LOAD_CART'; payload: CartItem[] }

const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, quantity, selectedColor, selectedSize } = action.payload
      const existingItemIndex = state.items.findIndex(
        item => item.id === product.id && 
        item.selectedColor === selectedColor && 
        item.selectedSize === selectedSize
      )

      // Calculate unit price based on quantity
      const unitPrice = calculateBestPrice(product, quantity)
      const newItem: CartItem = {
        ...product,
        quantity,
        selectedColor,
        selectedSize,
        unitPrice,
        totalPrice: unitPrice * quantity
      }

      let newItems: CartItem[]
      if (existingItemIndex >= 0) {
        // Update existing item
        newItems = [...state.items]
        const existingItem = newItems[existingItemIndex]
        const newQuantity = existingItem.quantity + quantity
        const newUnitPrice = calculateBestPrice(product, newQuantity)
        newItems[existingItemIndex] = {
          ...existingItem,
          quantity: newQuantity,
          unitPrice: newUnitPrice,
          totalPrice: newUnitPrice * newQuantity
        }
      } else {
        // Add new item
        newItems = [...state.items, newItem]
      }

      return calculateTotals(newItems)
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload)
      return calculateTotals(newItems)
    }

    case 'UPDATE_QUANTITY': {
      const { productId, quantity } = action.payload
      if (quantity <= 0) {
        const newItems = state.items.filter(item => item.id !== productId)
        return calculateTotals(newItems)
      }

      const newItems = state.items.map(item => {
        if (item.id === productId) {
          const newUnitPrice = calculateBestPrice(item, quantity)
          return {
            ...item,
            quantity,
            unitPrice: newUnitPrice,
            totalPrice: newUnitPrice * quantity
          }
        }
        return item
      })

      return calculateTotals(newItems)
    }

    case 'CLEAR_CART':
      return { items: [], totalItems: 0, totalPrice: 0 }

    case 'LOAD_CART':
      return calculateTotals(action.payload)

    default:
      return state
  }
}

const calculateBestPrice = (product: Product, quantity: number): number => {
  if (!product.priceBreaks || product.priceBreaks.length === 0) {
    return product.basePrice
  }

  let applicableBreak = product.priceBreaks[0]
  for (let i = product.priceBreaks.length - 1; i >= 0; i--) {
    if (quantity >= product.priceBreaks[i].minQty) {
      applicableBreak = product.priceBreaks[i]
      break
    }
  }

  return applicableBreak.price
}

const calculateTotals = (items: CartItem[]): CartState => {
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = items.reduce((sum, item) => sum + item.totalPrice, 0)
  return { items, totalItems, totalPrice }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, {
    items: [],
    totalItems: 0,
    totalPrice: 0
  })

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('swag-cart')
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart)
        dispatch({ type: 'LOAD_CART', payload: cartItems })
      } catch (error) {
        console.error('Error loading cart from localStorage:', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('swag-cart', JSON.stringify(state.items))
  }, [state.items])

  const addItem = (product: Product, quantity: number, selectedColor?: string, selectedSize?: string) => {
    dispatch({
      type: 'ADD_ITEM',
      payload: { product, quantity, selectedColor, selectedSize }
    })
  }

  const removeItem = (productId: number) => {
    dispatch({ type: 'REMOVE_ITEM', payload: productId })
  }

  const updateQuantity = (productId: number, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } })
  }

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' })
  }

  return (
    <CartContext.Provider value={{
      ...state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart
    }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
