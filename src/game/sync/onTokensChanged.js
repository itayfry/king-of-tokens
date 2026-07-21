import { syncPlayerToLeaderboard } from './syncPlayerToLeaderboard.js'
import { TOKEN_CHANGED } from '../../utils/events/tokenEvents.js'
import { on } from '../../utils/events/on.js'

export function bindTokenLeaderboardSync() {
  return on(window, TOKEN_CHANGED, () => {
    syncPlayerToLeaderboard()
  })
}
