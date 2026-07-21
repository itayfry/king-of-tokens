import { getWallet } from '../../store/wallet/walletStore.js'
import { getCurrentPlayerName } from '../../store/leaderboard/currentPlayer.js'
import { upsertEntry } from '../../store/leaderboard/leaderboardStore.js'

export function syncPlayerToLeaderboard() {
  const name = getCurrentPlayerName()
  const { balance } = getWallet()
  return upsertEntry(name, balance)
}
