/**
 * Text search utilities with accent normalization
 */

/**
 * Normalize text by removing accents and converting to lowercase
 */
export const normalizeText = (text: string): string => {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Remove accent marks
    .trim()
}

/**
 * Check if search term matches text (accent-insensitive)
 */
export const textMatches = (text: string, searchTerm: string): boolean => {
  const normalizedText = normalizeText(text)
  const normalizedSearch = normalizeText(searchTerm)
  return normalizedText.includes(normalizedSearch)
}

/**
 * Search products by name, SKU or description (accent-insensitive)
 */
export const searchProducts = <T extends { name: string; sku: string; description?: string }>(
  products: T[],
  searchTerm: string
): T[] => {
  if (!searchTerm.trim()) {
    return products
  }

  return products.filter(product => 
    textMatches(product.name, searchTerm) ||
    textMatches(product.sku, searchTerm) ||
    (product.description && textMatches(product.description, searchTerm))
  )
}
