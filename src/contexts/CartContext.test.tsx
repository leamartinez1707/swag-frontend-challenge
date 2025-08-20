import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { CartProvider, useCart } from './CartContext'
import { products } from '../data/products'

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <CartProvider>{children}</CartProvider>
)

describe('CartContext', () => {
  it('should initialize with empty cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    
    expect(result.current.items).toEqual([])
    expect(result.current.totalItems).toBe(0)
    expect(result.current.totalPrice).toBe(0)
  })

  it('should add item to cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    const testProduct = products[0]
    
    act(() => {
      result.current.addItem(testProduct, 2)
    })
    
    expect(result.current.items).toHaveLength(1)
    expect(result.current.items[0].id).toBe(testProduct.id)
    expect(result.current.items[0].quantity).toBe(2)
    expect(result.current.totalItems).toBe(2)
    expect(result.current.totalPrice).toBe(testProduct.basePrice * 2)
  })

  it('should update quantity when adding existing item', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    const testProduct = products[0]
    
    // Clear cart first to ensure clean state
    act(() => {
      result.current.clearCart()
    })
    
    // Add item first time
    act(() => {
      result.current.addItem(testProduct, 2)
    })
    
    // Verify initial state
    expect(result.current.items).toHaveLength(1)
    expect(result.current.items[0].quantity).toBe(2)
    
    // Add same item again
    act(() => {
      result.current.addItem(testProduct, 3)
    })
    
    expect(result.current.items).toHaveLength(1)
    expect(result.current.items[0].quantity).toBe(5) // 2 + 3
    expect(result.current.totalItems).toBe(5)
  })

  it('should remove item from cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    const testProduct = products[0]
    
    // Add item first
    act(() => {
      result.current.addItem(testProduct, 2)
    })
    
    // Remove item
    act(() => {
      result.current.removeItem(testProduct.id)
    })
    
    expect(result.current.items).toHaveLength(0)
    expect(result.current.totalItems).toBe(0)
    expect(result.current.totalPrice).toBe(0)
  })

  it('should update item quantity', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    const testProduct = products[0]
    
    // Add item first
    act(() => {
      result.current.addItem(testProduct, 2)
    })
    
    // Update quantity
    act(() => {
      result.current.updateQuantity(testProduct.id, 5)
    })
    
    expect(result.current.items[0].quantity).toBe(5)
    expect(result.current.totalItems).toBe(5)
    expect(result.current.totalPrice).toBe(testProduct.basePrice * 5)
  })

  it('should remove item when quantity is set to 0', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    const testProduct = products[0]
    
    // Add item first
    act(() => {
      result.current.addItem(testProduct, 2)
    })
    
    // Set quantity to 0
    act(() => {
      result.current.updateQuantity(testProduct.id, 0)
    })
    
    expect(result.current.items).toHaveLength(0)
  })

  it('should clear entire cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    const testProduct1 = products[0]
    const testProduct2 = products[1]
    
    // Add multiple items
    act(() => {
      result.current.addItem(testProduct1, 2)
      result.current.addItem(testProduct2, 3)
    })
    
    expect(result.current.items).toHaveLength(2)
    
    // Clear cart
    act(() => {
      result.current.clearCart()
    })
    
    expect(result.current.items).toHaveLength(0)
    expect(result.current.totalItems).toBe(0)
    expect(result.current.totalPrice).toBe(0)
  })

  it('should calculate total price correctly with multiple items', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    const testProduct1 = products[0]
    const testProduct2 = products[1]
    
    act(() => {
      result.current.addItem(testProduct1, 2)
      result.current.addItem(testProduct2, 3)
    })
    
    const expectedTotal = (testProduct1.basePrice * 2) + (testProduct2.basePrice * 3)
    
    expect(result.current.totalPrice).toBe(expectedTotal)
    expect(result.current.totalItems).toBe(5)
  })

  it('should check if item exists in cart by finding it', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    const testProduct = products[1] // Use a different product to avoid conflicts
    
    // Clear cart first to ensure clean state
    act(() => {
      result.current.clearCart()
    })
    
    // Now cart should be empty
    expect(result.current.items.find(item => item.id === testProduct.id)).toBeUndefined()
    
    act(() => {
      result.current.addItem(testProduct, 1)
    })
    
    // Now item should be in cart
    expect(result.current.items.find(item => item.id === testProduct.id)).toBeDefined()
  })

  it('should get item quantity by finding item in cart', () => {
    const { result } = renderHook(() => useCart(), { wrapper })
    const testProduct = products[2] // Use another different product
    
    // Clear cart first
    act(() => {
      result.current.clearCart()
    })
    
    // Initially quantity should be 0
    const initialItem = result.current.items.find(item => item.id === testProduct.id)
    expect(initialItem?.quantity || 0).toBe(0)
    
    act(() => {
      result.current.addItem(testProduct, 3)
    })
    
    const updatedItem = result.current.items.find(item => item.id === testProduct.id)
    expect(updatedItem?.quantity).toBe(3)
  })
})
