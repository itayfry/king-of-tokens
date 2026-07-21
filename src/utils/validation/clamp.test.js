import { describe, it, expect } from 'vitest'
import { clamp } from './clamp.js'

describe('clamp', () => {
  it('clamps into range', () => {
    expect(clamp(-1, 0, 10)).toBe(0)
    expect(clamp(5, 0, 10)).toBe(5)
    expect(clamp(99, 0, 10)).toBe(10)
  })
})
