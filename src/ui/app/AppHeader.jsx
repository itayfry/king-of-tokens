import { TokenBalance } from '../components/header/TokenBalance.jsx'
import { NavTabs } from '../components/header/NavTabs.jsx'
import { PlayerChip } from '../components/header/PlayerChip.jsx'

export function AppHeader({ screen, onScreenChange, score }) {
  return (
    <header className="app-header">
      <div className="brand">
        <span className="spark">✦</span>
        <div>
          <h1>KING <em>OF</em> TOKENS</h1>
          <p>SHAI HULUD'S TASK EMPORIUM</p>
        </div>
      </div>
      <NavTabs screen={screen} onChange={onScreenChange} />
      <div className="header-stats">
        <PlayerChip />
        <TokenBalance />
        <div className="score"><span>REPUTATION</span><b>{String(score).padStart(4, '0')}</b></div>
      </div>
    </header>
  )
}
