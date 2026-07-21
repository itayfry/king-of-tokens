import { describe, it, expect } from 'vitest'
import { formatTokenAmount } from './formatTokenAmount.js'

describe('formatTokenAmount', () => {
  it('formats with thousands separators', () => {
    expect(formatTokenAmount(1234)).toBe('1,234')
  })
})
