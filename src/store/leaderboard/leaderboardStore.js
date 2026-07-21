import { readJSON, writeJSON } from '../persistence/storageDriver.js'
import { STORAGE_KEYS } from '../persistence/storageKeys.js'
import { LEADERBOARD_SEED } from './leaderboardSeed.js'

export function getEntries() {
  return readJSON(STORAGE_KEYS.LEADERBOARD, LEADERBOARD_SEED)
}

export function upsertEntry(name, balance) {
  const entries = getEntries().filter(e => e.name !== name)
  entries.push({ name, balance })
  writeJSON(STORAGE_KEYS.LEADERBOARD, entries)
  return entries
}
