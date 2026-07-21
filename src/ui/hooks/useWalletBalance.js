import { useEffect, useState } from 'react'
import { getWallet } from '../../store/wallet/walletStore.js'
import { TOKEN_CHANGED } from '../../utils/events/tokenEvents.js'
import { on } from '../../utils/events/on.js'

export function useWalletBalance() {
  const [balance, setBalance] = useState(() => getWallet().balance)
  useEffect(() => on(window, TOKEN_CHANGED, () => setBalance(getWallet().balance)), [])
  return balance
}
