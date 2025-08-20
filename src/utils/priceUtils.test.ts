import { describe, it, expect } from 'vitest'
import { formatPrice, calculateDiscount, calculateBestPrice, calculateShipping, calculateTaxes } from './priceUtils'
import { products } from '../data/products'

describe('Price Utils', () => {
  describe('formatPrice', () => {
    it('should format price in Chilean Pesos', () => {
      expect(formatPrice(1000)).toBe('$1.000')
      expect(formatPrice(10000)).toBe('$10.000')
      expect(formatPrice(100000)).toBe('$100.000')
    })

    it('should handle decimal prices', () => {
      expect(formatPrice(1000.5)).toBe('$1.001')
      expect(formatPrice(1000.99)).toBe('$1.001')
    })

    it('should handle zero and negative prices', () => {
      expect(formatPrice(0)).toBe('$0')
      expect(formatPrice(-1000)).toBe('$-1.000') // Actual format from Chilean locale
    })
  })

  describe('calculateDiscount', () => {
    it('should calculate correct discount percentage', () => {
      expect(calculateDiscount(1000, 900)).toBe(10)
      expect(calculateDiscount(1000, 500)).toBe(50)
      expect(calculateDiscount(1000, 1000)).toBe(0)
    })

    it('should handle zero discounted price', () => {
      expect(calculateDiscount(1000, 0)).toBe(100)
    })

    it('should round discount percentage correctly', () => {
      expect(calculateDiscount(1000, 666.67)).toBeCloseTo(33.33, 1)
    })
  })

  describe('calculateBestPrice', () => {
    it('should return base price when no price breaks', () => {
      const productWithoutBreaks = { ...products[0], priceBreaks: undefined }
      expect(calculateBestPrice(productWithoutBreaks, 10)).toBe(productWithoutBreaks.basePrice)
    })

    it('should return base price for empty price breaks', () => {
      const productWithEmptyBreaks = { ...products[0], priceBreaks: [] }
      expect(calculateBestPrice(productWithEmptyBreaks, 10)).toBe(productWithEmptyBreaks.basePrice)
    })

    it('should calculate best price with price breaks', () => {
      const productWithBreaks = {
        ...products[0],
        basePrice: 1000,
        priceBreaks: [
          { minQty: 1, price: 1000 },
          { minQty: 10, price: 900 },
          { minQty: 50, price: 800 }
        ]
      }

      expect(calculateBestPrice(productWithBreaks, 5)).toBe(1000)
      expect(calculateBestPrice(productWithBreaks, 15)).toBe(900)
      expect(calculateBestPrice(productWithBreaks, 100)).toBe(800)
    })
  })

  describe('calculateShipping', () => {
    it('should return free shipping for orders over 50000', () => {
      expect(calculateShipping(60000)).toBe(0)
      expect(calculateShipping(50001)).toBe(0)
    })

    it('should charge shipping for orders under 50000', () => {
      expect(calculateShipping(30000)).toBe(5000)
      expect(calculateShipping(49999)).toBe(5000)
    })

    it('should handle exact threshold', () => {
      expect(calculateShipping(50000)).toBe(5000)
    })
  })

  describe('calculateTaxes', () => {
    it('should calculate 19% IVA correctly', () => {
      expect(calculateTaxes(1000)).toBe(190)
      expect(calculateTaxes(10000)).toBe(1900)
    })

    it('should round taxes to nearest peso', () => {
      expect(calculateTaxes(1001)).toBe(190) // 190.19 rounded to 190
      expect(calculateTaxes(1003)).toBe(191) // 190.57 rounded to 191
    })

    it('should handle zero subtotal', () => {
      expect(calculateTaxes(0)).toBe(0)
    })
  })
})
