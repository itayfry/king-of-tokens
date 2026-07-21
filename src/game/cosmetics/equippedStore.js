import { readJSON, writeJSON } from '../../store/persistence/storageDriver.js'
import { STORAGE_KEYS } from '../../store/persistence/storageKeys.js'

const empty = () => ({ crown: null, cardback: null, tabletheme: null })

export function getEquipped() {
  return readJSON(STORAGE_KEYS.EQUIPPED, empty())
}

export function equipItem(category, itemId) {
  const next = { ...getEquipped(), [category]: itemId }
  writeJSON(STORAGE_KEYS.EQUIPPED, next)
  return next
}
