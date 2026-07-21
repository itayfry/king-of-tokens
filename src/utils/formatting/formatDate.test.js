import { describe, it, expect } from 'vitest'
import { formatDate } from './formatDate.js'

describe('formatDate', () => {
  it('returns em dash for empty values', () => {
    expect(formatDate(null)).toBe('—')
  })

  it('formats a timestamp', () => {
    expect(formatDate(Date.UTC(2024, 0, 15))).toMatch(/Jan/)
  })
})
