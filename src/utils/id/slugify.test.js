import { describe, it, expect } from 'vitest'
import { slugify } from './slugify.js'

describe('slugify', () => {
  it('slugifies labels', () => {
    expect(slugify('Golden Crown')).toBe('golden-crown')
  })
})
