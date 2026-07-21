import { getCatalogItem } from '../../data/catalog/catalogIndex.js'
import { canAfford } from './canAfford.js'
import { applyPurchase } from './applyPurchase.js'

export function purchaseItem(itemId, quantity = 1) {
  const item = getCatalogItem(itemId)
  if (!item) return { ok: false, reason: 'unknown_item' }
  const totalPrice = item.price * quantity
  if (!canAfford(totalPrice)) return { ok: false, reason: 'insufficient_balance' }
  return applyPurchase(item, quantity)
}
