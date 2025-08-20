import { describe, it, expect } from 'vitest'
import { searchProducts } from './searchUtils'
import { products } from '../data/products'

describe('Search Utils', () => {
  describe('searchProducts', () => {
    it('should return all products when search term is empty', () => {
      const result = searchProducts(products, '')
      expect(result).toEqual(products)
    })

    it('should filter products by name', () => {
      // Use a partial match that should exist
      const searchTerm = 'aud' // From "Audífonos"
      const result = searchProducts(products, searchTerm)
      expect(result.length).toBeGreaterThan(0)
    })

    it('should be case insensitive', () => {
      const productName = products[0].name
      const upperCaseResult = searchProducts(products, productName.toUpperCase())
      const lowerCaseResult = searchProducts(products, productName.toLowerCase())
      const mixedCaseResult = searchProducts(products, productName)
      
      expect(upperCaseResult).toEqual(lowerCaseResult)
      expect(lowerCaseResult).toEqual(mixedCaseResult)
    })

    it('should return empty array for non-matching search', () => {
      const result = searchProducts(products, 'producto-que-no-existe-12345')
      expect(result).toEqual([])
    })

    it('should trim whitespace from search term', () => {
      const searchTerm = 'aud'
      const resultWithSpaces = searchProducts(products, `  ${searchTerm}  `)
      const resultWithoutSpaces = searchProducts(products, searchTerm)
      
      expect(resultWithSpaces).toEqual(resultWithoutSpaces)
    })
  })
})
