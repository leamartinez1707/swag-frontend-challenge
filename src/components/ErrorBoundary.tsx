import React from 'react'
import './ErrorBoundary.css'

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

interface ErrorBoundaryProps {
  children: React.ReactNode
  fallback?: React.ReactNode
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('Error Boundary caught an error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback
      }

      return (
        <div className="error-boundary">
          <div className="error-content">
            <span className="material-icons error-icon">error_outline</span>
            <h2 className="h3">¡Oops! Algo salió mal</h2>
            <p className="p1">
              Se produjo un error inesperado. Por favor, recarga la página o inténtalo más tarde.
            </p>
            <div className="error-actions">
              <button 
                className="btn btn-primary cta1"
                onClick={() => window.location.reload()}
              >
                <span className="material-icons">refresh</span>
                Recargar página
              </button>
              <button 
                className="btn btn-secondary cta1"
                onClick={() => this.setState({ hasError: false })}
              >
                Intentar de nuevo
              </button>
            </div>
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <details className="error-details">
                <summary>Detalles del error (solo desarrollo)</summary>
                <pre>{this.state.error.stack}</pre>
              </details>
            )}
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
