import { useState } from 'react'
import './ImageWithFallback.css'

interface ImageWithFallbackProps {
  src?: string
  alt: string
  className?: string
  fallbackIcon?: string
  placeholder?: boolean
}

const ImageWithFallback = ({ 
  src, 
  alt, 
  className = '', 
  fallbackIcon = 'image',
  placeholder = true 
}: ImageWithFallbackProps) => {
  const [imageError, setImageError] = useState(!src)
  const [isLoading, setIsLoading] = useState(!!src)

  const handleImageLoad = () => {
    setIsLoading(false)
  }

  const handleImageError = () => {
    setImageError(true)
    setIsLoading(false)
  }

  if (imageError || !src) {
    return (
      <div className={`image-fallback ${className}`}>
        {placeholder && (
          <>
            <span className="material-icons fallback-icon">{fallbackIcon}</span>
            <span className="fallback-text l1">Imagen no disponible</span>
          </>
        )}
      </div>
    )
  }

  return (
    <div className={`image-container ${className}`}>
      {isLoading && (
        <div className="image-loading">
          <div className="loading-spinner"></div>
        </div>
      )}
      <img
        src={src}
        alt={alt}
        onLoad={handleImageLoad}
        onError={handleImageError}
        className={`image ${isLoading ? 'loading' : 'loaded'}`}
      />
    </div>
  )
}

export default ImageWithFallback
