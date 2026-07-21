import { getWallet } from '../../store/wallet/walletStore.js'

export function getOwnedItemIds() {
  return [...new Set(getWallet().purchases.map(p => p.itemId))]
}

export function ownsItem(itemId) {
  return getOwnedItemIds().includes(itemId)
}
