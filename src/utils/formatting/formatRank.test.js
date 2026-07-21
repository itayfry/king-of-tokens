import { describe, it, expect } from 'vitest'
import { formatRank } from './formatRank.js'

describe('formatRank', () => {
  it('uses ordinal suffixes', () => {
    expect(formatRank(1)).toBe('1st')
    expect(formatRank(2)).toBe('2nd')
    expect(formatRank(3)).toBe('3rd')
    expect(formatRank(11)).toBe('11th')
    expect(formatRank(22)).toBe('22nd')
  })
})
