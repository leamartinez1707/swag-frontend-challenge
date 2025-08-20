import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

export const useURLFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const getFiltersFromURL = useCallback(() => {
    return {
      search: searchParams.get('search') || '',
      category: searchParams.get('category') || 'all',
      sortBy: searchParams.get('sortBy') || 'name',
      minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
      maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
      inStockOnly: searchParams.get('inStockOnly') === 'true'
    }
  }, [searchParams])

  const updateURLFilters = useCallback((filters: {
    search?: string
    category?: string
    sortBy?: string
    minPrice?: number
    maxPrice?: number
    inStockOnly?: boolean
  }) => {
    const newParams = new URLSearchParams(searchParams)
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value === undefined || value === '' || (key === 'category' && value === 'all')) {
        newParams.delete(key)
      } else {
        newParams.set(key, String(value))
      }
    })

    setSearchParams(newParams, { replace: true })
  }, [searchParams, setSearchParams])

  const clearAllFilters = useCallback(() => {
    setSearchParams({}, { replace: true })
  }, [setSearchParams])

  const getShareableURL = useCallback(() => {
    return `${window.location.origin}${window.location.pathname}?${searchParams.toString()}`
  }, [searchParams])

  return {
    getFiltersFromURL,
    updateURLFilters,
    clearAllFilters,
    getShareableURL
  }
}
