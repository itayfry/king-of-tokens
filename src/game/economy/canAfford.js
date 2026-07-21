import { getWallet } from '../../store/wallet/walletStore.js'

export function canAfford(totalPrice) {
  return getWallet().balance >= totalPrice
}
