import { describe, it, expect } from 'vitest'
import { createId } from './createId.js'

describe('createId', () => {
  it('prefixes generated ids', () => {
    expect(createId('shop')).toMatch(/^shop-/)
  })
})
