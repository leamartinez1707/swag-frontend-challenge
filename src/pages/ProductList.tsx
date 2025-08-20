import React from 'react'
import ProductCard from '../components/ProductCard'
import ProductFilters from '../components/ProductFilters'
import LoadingSpinner from '../components/LoadingSpinner'
import { products as allProducts } from '../data/products'
import { useProductFilters } from '../hooks'
import './ProductList.css'

const ProductList = () => {
  const {
    filteredProducts,
    filters,
    setCategory,
    setSearchQuery,
    setSortBy,
    setSupplier,
    setPriceRange,
    clearFilters,
    isSearching
  } = useProductFilters(allProducts)

  // All filter logic is now handled by the useProductFilters hook

  return (
    <div className="product-list-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <div className="page-info">
            <h1 className="page-title h2">Catálogo de Productos</h1>
            <p className="page-subtitle p1">
              Descubre nuestra selección de productos promocionales premium
            </p>
          </div>
          
          <div className="page-stats">
            <div className="stat-item">
              <span className="stat-value p1-medium">{filteredProducts.length}</span>
              <span className="stat-label l1">productos</span>
            </div>
            <div className="stat-item">
              <span className="stat-value p1-medium">6</span>
              <span className="stat-label l1">categorías</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <ProductFilters
          selectedCategory={filters.category}
          searchQuery={filters.searchQuery}
          sortBy={filters.sortBy}
          selectedSupplier={filters.supplier}
          priceRange={filters.priceRange}
          onCategoryChange={setCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onSupplierChange={setSupplier}
          onPriceRangeChange={setPriceRange}
          onClearFilters={clearFilters}
        />

        {/* Products Grid */}
        <div className="products-section">
          {isSearching ? (
            <LoadingSpinner size="large" message="Buscando productos..." />
          ) : filteredProducts.length === 0 ? (
            <div className="empty-state">
              <span className="material-icons">search_off</span>
              <h3 className="h2">No hay productos</h3>
              <p className="p1">No se encontraron productos que coincidan con tu búsqueda.</p>
              <button 
                className="btn btn-primary cta1"
                onClick={clearFilters}
              >
                Ver todos los productos
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ProductList