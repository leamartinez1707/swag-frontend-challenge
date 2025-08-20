import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useDebounce } from './useDebounce'

describe('useDebounce Hook', () => {
  it('should return initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 500))
    
    expect(result.current).toBe('initial')
  })

  it('should debounce value changes', async () => {
    vi.useFakeTimers()
    
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 }
      }
    )

    expect(result.current).toBe('initial')

    // Change the value
    rerender({ value: 'changed', delay: 500 })
    
    // Value should still be initial immediately after change
    expect(result.current).toBe('initial')

    // Fast-forward time by 400ms (less than delay)
    act(() => {
      vi.advanceTimersByTime(400)
    })
    
    // Value should still be initial
    expect(result.current).toBe('initial')

    // Fast-forward time by remaining 100ms (total 500ms)
    act(() => {
      vi.advanceTimersByTime(100)
    })
    
    // Now value should be updated
    expect(result.current).toBe('changed')

    vi.useRealTimers()
  })

  it('should cancel previous timeout on rapid changes', async () => {
    vi.useFakeTimers()
    
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      {
        initialProps: { value: 'initial', delay: 500 }
      }
    )

    // Change value multiple times rapidly
    rerender({ value: 'change1', delay: 500 })
    
    act(() => {
      vi.advanceTimersByTime(200)
    })
    
    rerender({ value: 'change2', delay: 500 })
    
    act(() => {
      vi.advanceTimersByTime(200)
    })
    
    rerender({ value: 'final', delay: 500 })
    
    // Fast-forward by full delay
    act(() => {
      vi.advanceTimersByTime(500)
    })
    
    // Should only have the final value, not intermediate ones
    expect(result.current).toBe('final')

    vi.useRealTimers()
  })
})
