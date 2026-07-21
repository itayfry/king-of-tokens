import { readJSON, writeJSON } from '../persistence/storageDriver.js'
import { STORAGE_KEYS } from '../persistence/storageKeys.js'

function randomPlayerName() {
  return `Player-${Math.random().toString(36).slice(2, 6)}`
}

export function getCurrentPlayerName() {
  const existing = readJSON(STORAGE_KEYS.CURRENT_PLAYER, null)
  if (existing) return existing
  const name = randomPlayerName()
  writeJSON(STORAGE_KEYS.CURRENT_PLAYER, name)
  return name
}
