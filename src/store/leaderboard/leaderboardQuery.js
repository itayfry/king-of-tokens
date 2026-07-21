import { getEntries } from './leaderboardStore.js'
import { topN } from './leaderboardRanking.js'

export function getTopLeaderboard(n = 10) {
  return topN(getEntries(), n)
}
