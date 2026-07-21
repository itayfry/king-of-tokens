import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const trayInfo = [
  { icon: '✦', label: 'VISION', color: 'violet' },
  { icon: '≋', label: 'REASONING', color: 'cyan' },
  { icon: '◉', label: 'VOICE', color: 'orange' }
]
const api = async (path, options) => (await fetch(path, options)).json()

function App() {
  const [game, setGame] = useState(null)
  const [showGuide, setShowGuide] = useState(false)
  const update = data => setGame(data)
  const action = (type, value) => api('/api/action', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, value }) }).then(update)
  useEffect(() => { api('/api/reset', { method: 'POST' }).then(update) }, [])
  useEffect(() => { const id = setInterval(() => api('/api/state').then(update), 650); return () => clearInterval(id) }, [])
  if (!game) return <main className="loading">BOOTING THE SANDWORM...</main>
  return <main>
    <header><div className="brand"><span className="spark">✦</span><div><h1>KING <em>OF</em> TOKENS</h1><p>SHAI HULUD'S TASK EMPORIUM</p></div></div><div className="header-actions"><button className="guide-button" onClick={() => setShowGuide(true)}>HOW TO PLAY</button><div className="score"><span>REPUTATION</span><b>{String(game.score).padStart(4, '0')}</b></div></div></header>
    <section className="marquee"><span>◈</span> {game.message} <span>◈</span></section>
    <div className="game-grid">
      <aside className="oracle"><div className="halo">◉</div><div className="face">◔</div><h2>SHAI HULUD</h2><p>THE TOKEN SULTAN</p><div className="speech">"Bring me clean prompts,<br/>and I shall bring wonders."</div><button className="broadcast" disabled={game.score < 100} onClick={() => action('broadcast')}>⌁ BROADCAST CALM<br/><small>100 REPUTATION</small></button></aside>
      <section className="station"><div className="section-label">01 / ASSEMBLE THE PROMPT</div><div className="trays">{trayInfo.map((t, i) => <div className={`tray ${t.color}`} key={t.label}><div className="tray-title"><span>{t.icon}</span>{t.label}<b>{game.tokens[i]}/9</b></div><div className="token-row">{Array.from({ length: 9 }, (_, n) => <button key={n} disabled={n >= game.tokens[i] || game.gameOver} className={n < game.tokens[i] ? 'token' : 'token empty'} onClick={() => action('select', i)}>{t.icon}</button>)}</div><button className="refill" onClick={() => action('refill', i)}>REFILL TRAY</button></div>)}</div>
        <div className="prompt"><div><span className="section-label">CURRENT PROMPT · {game.selected.length}/9 LAYERS</span><div className="layers">{game.selected.length ? game.selected.map((n, i) => <span key={i} className={trayInfo[n].color}>{trayInfo[n].icon}</span>) : <i>SELECT TOKEN LAYERS ABOVE</i>}</div></div><div className="prompt-actions"><button onClick={() => action('clear')}>CLEAR</button><button className="ship" onClick={() => action('serve')}>SHIP TASK ↗</button></div></div>
      </section>
      <aside className="queue"><div className="section-label">02 / CLIENT QUEUE <b>{game.queue.length}/5</b></div>{game.queue.map((task, i) => <article className="client" key={task.id}><div className="avatar">{task.name.slice(0,1)}</div><div><strong>{task.name}</strong><p>{task.request}</p><div className="need">NEEDS {task.needs.map((n, x) => <span key={x} className={trayInfo[x].color}>{trayInfo[x].icon}×{n}</span>)}</div></div><div className="patience"><i style={{ height: `${Math.max(0, task.patience)}%` }} /></div></article>)}{!game.queue.length && <div className="empty-queue">AWAITING TRANSMISSIONS...</div>}</aside>
    </div>{game.gameOver && <div className="gameover"><div><h2>THE QUEUE HAS RIOTED</h2><p>Final reputation: {game.score}</p><button onClick={() => api('/api/reset', { method: 'POST' }).then(update)}>REBOOT EMPORIUM</button></div></div>}
    <footer>HAND-CRAFTED AI TASKS · NO ACTUAL MODELS WERE DISTURBED · ↑ KEEP THE CLIENTS CALM</footer>{showGuide && <div className="guide-modal" role="dialog" aria-modal="true"><div><button className="close-guide" onClick={() => setShowGuide(false)}>×</button><h2>THE THREE-LAYER RITUAL</h2><ol><li>Read the client’s recipe in the queue.</li><li>Click that many Vision, Reasoning, and Voice tokens.</li><li>Ship the exact prompt before their patience empties.</li></ol><p>Every 100 reputation can calm the entire queue.</p></div></div>}
  </main>
}
createRoot(document.getElementById('root')).render(<App />)
