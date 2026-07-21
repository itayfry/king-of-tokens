import { getCatalogItem } from '../../data/catalog/catalogIndex.js'
import { getRecentPurchases } from '../../store/wallet/walletStore.js'
import { applyPurchase } from './applyPurchase.js'

export function hasPurchasedBefore(itemId) {
  return getRecentPurchases(50).some(p => p.itemId === itemId)
}

export function quickRepurchase(itemId) {
  const item = getCatalogItem(itemId)
  if (!item) return { ok: false, reason: 'unknown_item' }
  return applyPurchase(item, 1)
}
