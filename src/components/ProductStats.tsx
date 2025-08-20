import { useMemo } from 'react'
import { Product } from '../types/Product'
import './ProductStats.css'

interface ProductStatsProps {
  products: Product[]
  filteredProducts: Product[]
}

const ProductStats = ({ products, filteredProducts }: ProductStatsProps) => {
  const stats = useMemo(() => {
    const totalProducts = products.length
    const filteredCount = filteredProducts.length
    const inStockCount = filteredProducts.filter(p => p.stock > 0).length
    const avgPrice = filteredProducts.length > 0 
      ? filteredProducts.reduce((sum, p) => sum + p.basePrice, 0) / filteredProducts.length 
      : 0
    const categories = new Set(filteredProducts.map(p => p.category)).size

    return {
      totalProducts,
      filteredCount,
      inStockCount,
      avgPrice,
      categories,
      filterPercentage: totalProducts > 0 ? (filteredCount / totalProducts) * 100 : 0
    }
  }, [products, filteredProducts])

  return (
    <div className="product-stats">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">
            <span className="material-icons">inventory_2</span>
          </div>
          <div className="stat-info">
            <span className="stat-value h3">{stats.filteredCount}</span>
            <span className="stat-label l1">
              {stats.filteredCount === stats.totalProducts ? 'Productos' : `de ${stats.totalProducts} productos`}
            </span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <span className="material-icons">check_circle</span>
          </div>
          <div className="stat-info">
            <span className="stat-value h3">{stats.inStockCount}</span>
            <span className="stat-label l1">En stock</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <span className="material-icons">category</span>
          </div>
          <div className="stat-info">
            <span className="stat-value h3">{stats.categories}</span>
            <span className="stat-label l1">Categorías</span>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon">
            <span className="material-icons">payments</span>
          </div>
          <div className="stat-info">
            <span className="stat-value h3">
              ${Math.round(stats.avgPrice).toLocaleString()}
            </span>
            <span className="stat-label l1">Precio promedio</span>
          </div>
        </div>
      </div>

      {stats.filterPercentage < 100 && (
        <div className="filter-summary">
          <div className="filter-bar">
            <div 
              className="filter-progress" 
              style={{ width: `${stats.filterPercentage}%` }}
            ></div>
          </div>
          <span className="filter-text l1">
            Mostrando {stats.filterPercentage.toFixed(1)}% del catálogo
          </span>
        </div>
      )}
    </div>
  )
}

export default ProductStats
