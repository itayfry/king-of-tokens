import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import { AppHeader } from './ui/app/AppHeader.jsx'
import { GameArena } from './ui/screens/GameArena.jsx'
import { ShopScreen } from './ui/screens/ShopScreen.jsx'
import { LeaderboardScreen } from './ui/screens/LeaderboardScreen.jsx'
import { SCREENS } from './ui/nav/screens.js'
import { useScreen } from './ui/hooks/useScreen.js'
import { checkForWin, resetWinWatcher } from './game/winWatcher.js'
import { bindTokenLeaderboardSync } from './game/sync/onTokensChanged.js'
import { syncPlayerToLeaderboard } from './game/sync/syncPlayerToLeaderboard.js'

const api = async (path, options) => (await fetch(path, options)).json()

function App() {
  const [game, setGame] = useState(null)
  const [screen, setScreen] = useScreen(SCREENS.GAME)
  const update = data => {
    setGame(data)
    if (data) checkForWin(data.score)
  }
  const action = (type, value) =>
    api('/api/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type, value })
    }).then(update)

  useEffect(() => {
    bindTokenLeaderboardSync()
    syncPlayerToLeaderboard()
    api('/api/reset', { method: 'POST' }).then(update)
  }, [])

  useEffect(() => {
    const id = setInterval(() => api('/api/state').then(update), 650)
    return () => clearInterval(id)
  }, [])

  if (!game) return <main className="loading">BOOTING THE SANDWORM...</main>

  return (
    <main>
      <AppHeader screen={screen} onScreenChange={setScreen} score={game.score} />
      {screen === SCREENS.GAME && (
        <GameArena
          game={game}
          action={action}
          onReset={() => {
            resetWinWatcher()
            api('/api/reset', { method: 'POST' }).then(update)
          }}
        />
      )}
      {screen === SCREENS.SHOP && <ShopScreen />}
      {screen === SCREENS.LEADERBOARD && <LeaderboardScreen />}
      <footer>HAND-CRAFTED AI TASKS · NO ACTUAL MODELS WERE DISTURBED · ↑ KEEP THE CLIENTS CALM</footer>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
