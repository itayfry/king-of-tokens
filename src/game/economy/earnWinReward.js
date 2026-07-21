import { credit } from '../../store/wallet/walletStore.js'
import { WIN_REWARD_AMOUNT } from './rewardRules.js'

export function earnWinReward() {
  const wallet = credit(WIN_REWARD_AMOUNT)
  window.dispatchEvent(new CustomEvent('tokens:changed'))
  return wallet
}
