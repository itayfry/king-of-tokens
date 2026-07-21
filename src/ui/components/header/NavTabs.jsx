import { SCREENS } from '../../nav/screens.js'
import { SCREEN_LABELS } from '../../nav/screenLabels.js'

const ORDER = [SCREENS.GAME, SCREENS.SHOP, SCREENS.LEADERBOARD]

export function NavTabs({ screen, onChange }) {
  return (
    <nav className="nav-tabs">
      {ORDER.map(id => (
        <button
          key={id}
          type="button"
          className={screen === id ? 'active' : ''}
          onClick={() => onChange(id)}
        >
          {SCREEN_LABELS[id]}
        </button>
      ))}
    </nav>
  )
}
