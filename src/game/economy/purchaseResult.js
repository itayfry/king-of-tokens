export function okPurchase(itemId, totalPrice) {
  return { ok: true, itemId, totalPrice }
}

export function failPurchase(reason) {
  return { ok: false, reason }
}
