import { describe, it, expect, beforeEach } from 'vitest'
import { readJSON, writeJSON, removeKey } from './storageDriver.js'

describe('storageDriver', () => {
  const key = 'test.key'

  beforeEach(() => {
    removeKey(key)
  })

  it('returns the fallback when nothing is stored', () => {
    expect(readJSON(key, { count: 0 })).toEqual({ count: 0 })
  })

  it('round-trips a JSON-serializable value', () => {
    writeJSON(key, { count: 3, items: ['a', 'b'] })
    expect(readJSON(key, null)).toEqual({ count: 3, items: ['a', 'b'] })
  })

  it('returns the fallback if the stored value is corrupt', () => {
    globalThis.localStorage
      ? globalThis.localStorage.setItem(key, '{not json')
      : null
    expect(readJSON(key, 'fallback')).toBe('fallback')
  })

  it('removeKey clears a previously written value', () => {
    writeJSON(key, 'value')
    removeKey(key)
    expect(readJSON(key, null)).toBe(null)
  })
})
