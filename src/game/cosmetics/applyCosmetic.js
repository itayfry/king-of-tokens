import { equipItem } from './equippedStore.js'
import { ownsItem } from './ownedItems.js'

export function applyCosmetic(item) {
  if (!ownsItem(item.id)) return { ok: false, reason: 'not_owned' }
  equipItem(item.category, item.id)
  return { ok: true, itemId: item.id }
}
