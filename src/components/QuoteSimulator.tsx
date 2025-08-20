import { useState } from 'react'
import { Product } from '../types/Product'
import { useToast } from '../contexts/ToastProvider'
import { formatPrice, calculateBestPrice, calculateShipping, calculateTaxes, downloadQuoteFile } from '../utils'
import './QuoteSimulator.css'

interface QuoteSimulatorProps {
  product: Product
  quantity: number
}

interface CompanyInfo {
  companyName: string
  contactName: string
  email: string
  phone: string
  rut: string
}

const QuoteSimulator = ({ product, quantity }: QuoteSimulatorProps) => {
  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    rut: ''
  })
  const [isOpen, setIsOpen] = useState(false)
  const { showToast } = useToast()

  // Calculate pricing - using utils
  const unitPrice = calculateBestPrice(product, quantity)
  const subtotal = unitPrice * quantity
  const discount = ((product.basePrice - unitPrice) / product.basePrice) * 100
  const shipping = calculateShipping(subtotal)
  const taxes = calculateTaxes(subtotal)
  const total = subtotal + shipping + taxes

  const handleInputChange = (field: keyof CompanyInfo, value: string) => {
    setCompanyInfo(prev => ({ ...prev, [field]: value }))
  }

  const generateQuote = () => {
    const quote = {
      id: `COT-${Date.now()}`,
      date: new Date().toLocaleDateString('es-CL'),
      companyInfo,
      product: {
        name: product.name,
        sku: product.sku,
        quantity,
        unitPrice,
        subtotal
      },
      pricing: {
        subtotal,
        discount: discount > 0 ? discount : 0,
        shipping,
        taxes,
        total
      }
    }

    // Use utility function to download file
    downloadQuoteFile(quote, formatPrice)

    showToast('Cotización generada y descargada exitosamente', 'success')
    setIsOpen(false)
  }

  const isFormValid = Object.values(companyInfo).every(value => value.trim() !== '')

  if (!isOpen) {
    return (
      <button 
        className="btn btn-secondary quote-trigger cta1"
        onClick={() => setIsOpen(true)}
      >
        <span className="material-icons">request_quote</span>
        Generar cotización oficial
      </button>
    )
  }

  return (
    <div className="quote-simulator">
      <div className="quote-header">
        <h3 className="quote-title p1-medium">Simulador de Cotización</h3>
        <button 
          className="close-quote"
          onClick={() => setIsOpen(false)}
        >
          <span className="material-icons">close</span>
        </button>
      </div>

      <div className="quote-content">
        {/* Company Information Form */}
        <div className="company-form">
          <h4 className="form-section-title p1-medium">Datos de la empresa</h4>
          
          <div className="form-row">
            <div className="form-field">
              <label className="field-label l1">Empresa *</label>
              <input
                type="text"
                value={companyInfo.companyName}
                onChange={(e) => handleInputChange('companyName', e.target.value)}
                className="form-input p1"
                placeholder="Nombre de la empresa"
              />
            </div>
            
            <div className="form-field">
              <label className="field-label l1">RUT Empresa *</label>
              <input
                type="text"
                value={companyInfo.rut}
                onChange={(e) => handleInputChange('rut', e.target.value)}
                className="form-input p1"
                placeholder="12.345.678-9"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label className="field-label l1">Contacto *</label>
              <input
                type="text"
                value={companyInfo.contactName}
                onChange={(e) => handleInputChange('contactName', e.target.value)}
                className="form-input p1"
                placeholder="Nombre del contacto"
              />
            </div>
            
            <div className="form-field">
              <label className="field-label l1">Teléfono *</label>
              <input
                type="text"
                value={companyInfo.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                className="form-input p1"
                placeholder="+56 9 1234 5678"
              />
            </div>
          </div>

          <div className="form-field">
            <label className="field-label l1">Email *</label>
            <input
              type="email"
              value={companyInfo.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="form-input p1"
              placeholder="contacto@empresa.cl"
            />
          </div>
        </div>

        {/* Quote Summary */}
        <div className="quote-summary">
          <h4 className="form-section-title p1-medium">Resumen de cotización</h4>
          
          <div className="product-summary">
            <div className="summary-row">
              <span className="summary-label p1">Producto:</span>
              <span className="summary-value p1-medium">{product.name}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label p1">SKU:</span>
              <span className="summary-value p1">{product.sku}</span>
            </div>
            <div className="summary-row">
              <span className="summary-label p1">Cantidad:</span>
              <span className="summary-value p1-medium">{quantity} unidades</span>
            </div>
            <div className="summary-row">
              <span className="summary-label p1">Precio unitario:</span>
              <span className="summary-value p1-medium">{formatPrice(unitPrice)}</span>
            </div>
          </div>

          <div className="pricing-breakdown">
            <div className="summary-row">
              <span className="summary-label p1">Subtotal:</span>
              <span className="summary-value p1-medium">{formatPrice(subtotal)}</span>
            </div>
            
            {discount > 0 && (
              <div className="summary-row discount-row">
                <span className="summary-label p1">Descuento ({discount.toFixed(1)}%):</span>
                <span className="summary-value discount-value p1-medium">
                  -{formatPrice(product.basePrice * quantity - subtotal)}
                </span>
              </div>
            )}
            
            <div className="summary-row">
              <span className="summary-label p1">Envío:</span>
              <span className="summary-value p1">
                {shipping === 0 ? 'GRATIS' : formatPrice(shipping)}
              </span>
            </div>
            
            <div className="summary-row">
              <span className="summary-label p1">IVA (19%):</span>
              <span className="summary-value p1">{formatPrice(taxes)}</span>
            </div>
            
            <div className="summary-row total-row">
              <span className="summary-label total-label p1-medium">TOTAL:</span>
              <span className="summary-value total-value h2">{formatPrice(total)}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="quote-actions">
          <button 
            className="btn btn-secondary"
            onClick={() => setIsOpen(false)}
          >
            Cancelar
          </button>
          
          <button 
            className="btn btn-primary cta1"
            onClick={generateQuote}
            disabled={!isFormValid}
          >
            <span className="material-icons">download</span>
            Generar y descargar cotización
          </button>
        </div>
      </div>
    </div>
  )
}

export default QuoteSimulator
