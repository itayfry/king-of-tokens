import { getCurrentPlayerName } from '../../../store/leaderboard/currentPlayer.js'

export function PlayerChip() {
  return <div className="player-chip">{getCurrentPlayerName()}</div>
}
