import { useState } from 'react'
import { useToast } from '../contexts/ToastProvider'
import './ShareButton.css'

interface ShareButtonProps {
  url: string
  title?: string
  className?: string
}

const ShareButton = ({ url, title = 'Compartir búsqueda', className = '' }: ShareButtonProps) => {
  const [isLoading, setIsLoading] = useState(false)
  const { showToast } = useToast()

  const handleShare = async () => {
    setIsLoading(true)
    
    try {
      // Try native Web Share API first
      if (navigator.share) {
        await navigator.share({
          title: title,
          url: url
        })
        showToast('Búsqueda compartida exitosamente', 'success')
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(url)
        showToast('Link copiado al portapapeles', 'success')
      }
    } catch (error) {
      // Manual fallback
      const textArea = document.createElement('textarea')
      textArea.value = url
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      showToast('Link copiado al portapapeles', 'success')
    }
    
    setIsLoading(false)
  }

  return (
    <button
      onClick={handleShare}
      disabled={isLoading}
      className={`share-button ${className}`}
      title={title}
    >
      <span className="material-icons">
        {isLoading ? 'hourglass_empty' : 'share'}
      </span>
      <span className="share-text l1">Compartir</span>
    </button>
  )
}

export default ShareButton
