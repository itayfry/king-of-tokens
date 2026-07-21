import { earnWinReward } from './economy/earnWinReward.js'

let lastScore = 0

export function checkForWin(currentScore) {
  if (currentScore > lastScore) earnWinReward()
  lastScore = currentScore
}

export function resetWinWatcher() {
  lastScore = 0
}
