import { describe, it, expect, beforeEach } from 'vitest'
import { removeKey } from '../persistence/storageDriver.js'
import { STORAGE_KEYS } from '../persistence/storageKeys.js'
import { getWallet, credit, debit, recordPurchase, getRecentPurchases } from './walletStore.js'

describe('walletStore', () => {
  beforeEach(() => {
    removeKey(STORAGE_KEYS.WALLET)
  })

  it('starts with a zeroed-out wallet', () => {
    expect(getWallet()).toEqual({ balance: 0, totalEarned: 0, totalSpent: 0, purchases: [] })
  })

  it('credit increases balance and totalEarned', () => {
    credit(50)
    expect(getWallet()).toMatchObject({ balance: 50, totalEarned: 50 })
  })

  it('debit decreases balance and increases totalSpent', () => {
    credit(50)
    debit(20)
    expect(getWallet()).toMatchObject({ balance: 30, totalSpent: 20 })
  })

  it('recordPurchase appends to the purchase list', () => {
    recordPurchase({ itemId: 'crown-gold', price: 10, purchasedAt: 1 })
    recordPurchase({ itemId: 'crown-silver', price: 5, purchasedAt: 2 })
    expect(getWallet().purchases).toHaveLength(2)
  })

  it('getRecentPurchases returns newest first, capped at the limit', () => {
    for (let i = 0; i < 7; i++) {
      recordPurchase({ itemId: `item-${i}`, price: 1, purchasedAt: i })
    }
    const recent = getRecentPurchases(3)
    expect(recent.map(p => p.itemId)).toEqual(['item-6', 'item-5', 'item-4'])
  })
})
