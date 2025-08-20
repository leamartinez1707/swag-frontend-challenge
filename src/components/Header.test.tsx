import { describe, it, expect } from 'vitest'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { render } from '../test/test-utils'
import Header from './Header'

describe('Header Component', () => {
  it('renders the SWAG logo', () => {
    render(<Header />)
    
    const logo = screen.getByText('SWAG Challenge')
    expect(logo).toBeInTheDocument()
  })

  it('renders navigation links', () => {
    render(<Header />)
    
    const homeLink = screen.getByText('Catálogo')
    const cartLink = screen.getByText(/Carrito/i)
    
    expect(homeLink).toBeInTheDocument()
    expect(cartLink).toBeInTheDocument()
  })

  it('navigates to home when clicking logo', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    const logo = screen.getByText('SWAG Challenge')
    await user.click(logo)
    
    // The logo should be clickable (it's a link)
    expect(logo.closest('a')).toHaveAttribute('href', '/')
  })

  it('shows cart with count', () => {
    render(<Header />)
    
    // Cart should show count in parentheses
    const cartButton = screen.getByText(/Carrito \(\d+\)/)
    expect(cartButton).toBeInTheDocument()
  })
})
