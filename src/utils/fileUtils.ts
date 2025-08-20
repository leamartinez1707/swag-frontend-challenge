/**
 * File export utilities
 */

interface QuoteData {
  id: string
  date: string
  companyInfo: {
    companyName: string
    contactName: string
    email: string
    phone: string
    rut: string
  }
  product: {
    name: string
    sku: string
    quantity: number
    unitPrice: number
    subtotal: number
  }
  pricing: {
    subtotal: number
    discount: number
    shipping: number
    taxes: number
    total: number
  }
}

/**
 * Generate and download a quote file
 */
export const downloadQuoteFile = (quoteData: QuoteData, formatPrice: (price: number) => string) => {
  const quoteText = `
COTIZACIÓN ${quoteData.id}
Fecha: ${quoteData.date}

DATOS DE LA EMPRESA:
Empresa: ${quoteData.companyInfo.companyName}
Contacto: ${quoteData.companyInfo.contactName}
Email: ${quoteData.companyInfo.email}
Teléfono: ${quoteData.companyInfo.phone}
RUT: ${quoteData.companyInfo.rut}

PRODUCTO:
${quoteData.product.name} (${quoteData.product.sku})
Cantidad: ${quoteData.product.quantity} unidades
Precio unitario: ${formatPrice(quoteData.product.unitPrice)}
${quoteData.pricing.discount > 0 ? `Descuento: ${quoteData.pricing.discount.toFixed(1)}%` : ''}

RESUMEN DE COSTOS:
Subtotal: ${formatPrice(quoteData.pricing.subtotal)}
${quoteData.pricing.discount > 0 ? `Descuento aplicado: -${formatPrice((quoteData.product.quantity * (quoteData.product.unitPrice / (1 - quoteData.pricing.discount / 100))) - quoteData.pricing.subtotal)}` : ''}
Envío: ${formatPrice(quoteData.pricing.shipping)}
IVA (19%): ${formatPrice(quoteData.pricing.taxes)}
TOTAL: ${formatPrice(quoteData.pricing.total)}

Tiempo de producción: 7-10 días hábiles
Validez de la cotización: 30 días

---
SWAG Challenge - Productos Promocionales
  `.trim()

  // Create and download file
  const blob = new Blob([quoteText], { type: 'text/plain; charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `cotizacion-${quoteData.id}.txt`
  a.style.display = 'none'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
