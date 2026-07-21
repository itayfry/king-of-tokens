import { describe, it, expect, beforeEach } from 'vitest'
import { removeKey } from '../persistence/storageDriver.js'
import { STORAGE_KEYS } from '../persistence/storageKeys.js'
import { getEntries, upsertEntry } from './leaderboardStore.js'

describe('leaderboardStore', () => {
  beforeEach(() => {
    removeKey(STORAGE_KEYS.LEADERBOARD)
  })

  it('falls back to the seed list when empty', () => {
    expect(getEntries().length).toBeGreaterThan(0)
  })

  it('upsertEntry replaces an existing entry for the same name', () => {
    upsertEntry('Player-1', 20)
    upsertEntry('Player-1', 45)
    const mine = getEntries().filter(e => e.name === 'Player-1')
    expect(mine).toHaveLength(1)
    expect(mine[0].balance).toBe(45)
  })
})
