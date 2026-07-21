import { describe, it, expect } from 'vitest'
import { isPositiveInt } from './isPositiveInt.js'

describe('isPositiveInt', () => {
  it('accepts positive integers only', () => {
    expect(isPositiveInt(3)).toBe(true)
    expect(isPositiveInt(0)).toBe(false)
    expect(isPositiveInt(1.5)).toBe(false)
  })
})
