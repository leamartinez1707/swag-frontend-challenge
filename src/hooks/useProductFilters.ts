import { useState, useMemo } from 'react'
import { Product } from '../types/Product'
import { searchProducts } from '../utils'
import { useDebounce } from './useDebounce'

interface FilterState {
  category: string
  searchQuery: string
  sortBy: string
  supplier: string
  priceRange: { min: number; max: number }
}

interface UseProductFiltersResult {
  filteredProducts: Product[]
  filters: FilterState
  setCategory: (category: string) => void
  setSearchQuery: (query: string) => void
  setSortBy: (sort: string) => void
  setSupplier: (supplier: string) => void
  setPriceRange: (range: { min: number; max: number }) => void
  clearFilters: () => void
  isSearching: boolean
}

export const useProductFilters = (products: Product[]): UseProductFiltersResult => {
  const [filters, setFilters] = useState<FilterState>({
    category: 'all',
    searchQuery: '',
    sortBy: 'name',
    supplier: '',
    priceRange: { min: 0, max: 0 }
  })

  // Debounce search query to avoid excessive filtering
  const debouncedSearchQuery = useDebounce(filters.searchQuery, 300)
  const isSearching = filters.searchQuery !== debouncedSearchQuery

  const filteredProducts = useMemo(() => {
    let filtered = [...products]

    // Category filter
    if (filters.category !== 'all') {
      filtered = filtered.filter(product => product.category === filters.category)
    }

    // Supplier filter
    if (filters.supplier) {
      filtered = filtered.filter(product => product.supplier === filters.supplier)
    }

    // Price range filter
    if (filters.priceRange.min > 0 || filters.priceRange.max > 0) {
      filtered = filtered.filter(product => {
        if (filters.priceRange.min > 0 && product.basePrice < filters.priceRange.min) return false
        if (filters.priceRange.max > 0 && product.basePrice > filters.priceRange.max) return false
        return true
      })
    }

    // Search filter with debounced query
    if (debouncedSearchQuery) {
      filtered = searchProducts(filtered, debouncedSearchQuery)
    }

    // Sorting
    switch (filters.sortBy) {
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name))
        break
      case 'price':
        filtered.sort((a, b) => a.basePrice - b.basePrice)
        break
      case 'stock':
        filtered.sort((a, b) => b.stock - a.stock)
        break
      default:
        break
    }

    return filtered
  }, [products, filters.category, filters.supplier, filters.priceRange, filters.sortBy, debouncedSearchQuery])

  const setCategory = (category: string) => {
    setFilters(prev => ({ ...prev, category }))
  }

  const setSearchQuery = (searchQuery: string) => {
    setFilters(prev => ({ ...prev, searchQuery }))
  }

  const setSortBy = (sortBy: string) => {
    setFilters(prev => ({ ...prev, sortBy }))
  }

  const setSupplier = (supplier: string) => {
    setFilters(prev => ({ ...prev, supplier }))
  }

  const setPriceRange = (priceRange: { min: number; max: number }) => {
    setFilters(prev => ({ ...prev, priceRange }))
  }

  const clearFilters = () => {
    setFilters({
      category: 'all',
      searchQuery: '',
      sortBy: filters.sortBy, // Keep current sorting
      supplier: '',
      priceRange: { min: 0, max: 0 }
    })
  }

  return {
    filteredProducts,
    filters,
    setCategory,
    setSearchQuery,
    setSortBy,
    setSupplier,
    setPriceRange,
    clearFilters,
    isSearching
  }
}
