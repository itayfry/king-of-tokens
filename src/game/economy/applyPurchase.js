import { debit, recordPurchase } from '../../store/wallet/walletStore.js'

export function applyPurchase(item, quantity) {
  const totalPrice = item.price * quantity
  debit(totalPrice)
  recordPurchase({ itemId: item.id, price: totalPrice, purchasedAt: Date.now() })
  window.dispatchEvent(new CustomEvent('tokens:changed'))
  return { ok: true, itemId: item.id, totalPrice }
}
