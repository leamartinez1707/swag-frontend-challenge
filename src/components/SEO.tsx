import { useEffect } from 'react'

interface SEOProps {
  title?: string
  description?: string
  keywords?: string
  image?: string
  url?: string
}

const SEO = ({ 
  title = 'SWAG Challenge - Mini Catálogo',
  description = 'Catálogo de productos SWAG con filtros avanzados, cotizador y carrito de compras',
  keywords = 'swag, productos, catálogo, cotizador, merchandising',
  image = '/vite.svg',
  url
}: SEOProps) => {
  useEffect(() => {
    // Update document title
    document.title = title

    // Update or create meta tags
    const updateMetaTag = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('property', property)
        document.head.appendChild(meta)
      }
      meta.content = content
    }

    const updateNameMeta = (name: string, content: string) => {
      let meta = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement
      if (!meta) {
        meta = document.createElement('meta')
        meta.setAttribute('name', name)
        document.head.appendChild(meta)
      }
      meta.content = content
    }

    // Basic meta tags
    updateNameMeta('description', description)
    updateNameMeta('keywords', keywords)

    // Open Graph tags
    updateMetaTag('og:title', title)
    updateMetaTag('og:description', description)
    updateMetaTag('og:image', image)
    updateMetaTag('og:type', 'website')
    
    if (url) {
      updateMetaTag('og:url', url)
    }

    // Twitter Card tags
    updateNameMeta('twitter:card', 'summary_large_image')
    updateNameMeta('twitter:title', title)
    updateNameMeta('twitter:description', description)
    updateNameMeta('twitter:image', image)

  }, [title, description, keywords, image, url])

  return null
}

export default SEO
