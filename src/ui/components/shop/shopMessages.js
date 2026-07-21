export function purchaseSuccessMessage(itemId) {
  return `Purchased ${itemId}`
}

export function purchaseFailMessage(reason) {
  return `Could not buy: ${reason}`
}
