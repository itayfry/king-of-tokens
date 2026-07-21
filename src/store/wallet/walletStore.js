import { readJSON, writeJSON } from '../persistence/storageDriver.js'
import { STORAGE_KEYS } from '../persistence/storageKeys.js'

const emptyWallet = () => ({ balance: 0, totalEarned: 0, totalSpent: 0, purchases: [] })

export function getWallet() {
  return readJSON(STORAGE_KEYS.WALLET, emptyWallet())
}

function saveWallet(wallet) {
  writeJSON(STORAGE_KEYS.WALLET, wallet)
  return wallet
}

export function credit(amount) {
  const wallet = getWallet()
  wallet.balance += amount
  wallet.totalEarned += amount
  return saveWallet(wallet)
}

export function debit(amount) {
  const wallet = getWallet()
  wallet.balance -= amount
  wallet.totalSpent += amount
  return saveWallet(wallet)
}

export function recordPurchase(purchase) {
  const wallet = getWallet()
  wallet.purchases.push(purchase)
  return saveWallet(wallet)
}

export function getRecentPurchases(limit = 5) {
  return getWallet().purchases.slice(-limit).reverse()
}
