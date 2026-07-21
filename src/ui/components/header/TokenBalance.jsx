import { formatTokenAmount } from '../../../utils/formatting/formatTokenAmount.js'
import { useWalletBalance } from '../../hooks/useWalletBalance.js'

export function TokenBalance() {
  const balance = useWalletBalance()
  return (
    <div className="token-balance" title="Token balance">
      <span>TOKENS</span>
      <b>{formatTokenAmount(balance)}</b>
    </div>
  )
}
