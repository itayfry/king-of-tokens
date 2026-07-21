import { getRecentPurchases } from '../../store/wallet/walletStore.js'
import { getCatalogItem } from '../../data/catalog/catalogIndex.js'

export function getRecentPurchasesWithItems(limit = 5) {
  return getRecentPurchases(limit)
    .map(p => ({ ...p, item: getCatalogItem(p.itemId) }))
    .filter(p => p.item)
}
