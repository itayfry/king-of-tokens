import { ScreenShell } from '../components/shared/ScreenShell.jsx'
import { PanelTitle } from '../components/shared/PanelTitle.jsx'
import { LeaderboardList } from '../components/leaderboard/LeaderboardList.jsx'
import { PlayerBadge } from '../components/leaderboard/PlayerBadge.jsx'
import { getEntries } from '../../store/leaderboard/leaderboardStore.js'
import { topN } from '../../store/leaderboard/leaderboardRanking.js'
import { getCurrentPlayerName } from '../../store/leaderboard/currentPlayer.js'
import { syncPlayerToLeaderboard } from '../../game/sync/syncPlayerToLeaderboard.js'

export function LeaderboardScreen() {
  syncPlayerToLeaderboard()
  const currentName = getCurrentPlayerName()
  const entries = topN(getEntries(), 10)
  return (
    <ScreenShell className="leaderboard-screen">
      <PanelTitle eyebrow="04 / LEADERBOARD" title="Token nobility" subtitle="Top balances, stored locally in your browser." />
      <PlayerBadge name={currentName} />
      <LeaderboardList entries={entries} currentName={currentName} />
    </ScreenShell>
  )
}
