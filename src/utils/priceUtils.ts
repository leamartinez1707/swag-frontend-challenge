/**
 * Utility functions for price formatting and calculations
 */

import { Product } from '../types/Product'

/**
 * Format price in Chilean Pesos (CLP)
 */
export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
    minimumFractionDigits: 0
  }).format(price)
}

/**
 * Calculate the best price for a given quantity based on price breaks
 */
export const calculateBestPrice = (product: Product, quantity: number): number => {
  if (!product.priceBreaks || product.priceBreaks.length === 0) {
    return product.basePrice
  }

  // Find the best applicable price break (highest minQty that the quantity meets)
  let applicableBreak = product.priceBreaks[0]
  for (let i = product.priceBreaks.length - 1; i >= 0; i--) {
    if (quantity >= product.priceBreaks[i].minQty) {
      applicableBreak = product.priceBreaks[i]
      break
    }
  }

  return applicableBreak.price
}

/**
 * Calculate discount percentage
 */
export const calculateDiscount = (basePrice: number, discountedPrice: number): number => {
  return ((basePrice - discountedPrice) / basePrice) * 100
}

/**
 * Calculate shipping cost
 */
export const calculateShipping = (subtotal: number): number => {
  return subtotal > 50000 ? 0 : 5000
}

/**
 * Calculate taxes (IVA 19%)
 */
export const calculateTaxes = (subtotal: number): number => {
  return Math.round(subtotal * 0.19)
}
