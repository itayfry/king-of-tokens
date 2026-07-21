import { describe, it, expect, beforeEach } from 'vitest'
import { removeKey } from '../persistence/storageDriver.js'
import { STORAGE_KEYS } from '../persistence/storageKeys.js'
import { getCurrentPlayerName } from './currentPlayer.js'

describe('currentPlayer', () => {
  beforeEach(() => {
    removeKey(STORAGE_KEYS.CURRENT_PLAYER)
  })

  it('generates and persists a name on first call', () => {
    const name = getCurrentPlayerName()
    expect(name).toMatch(/^Player-/)
    expect(getCurrentPlayerName()).toBe(name)
  })
})
