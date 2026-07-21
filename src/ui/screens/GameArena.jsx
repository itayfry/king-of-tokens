const trayInfo = [
  { icon: '✦', label: 'VISION', color: 'violet' },
  { icon: '≋', label: 'REASONING', color: 'cyan' },
  { icon: '◉', label: 'VOICE', color: 'orange' }
]

export function GameArena({ game, action, onReset }) {
  return (
    <>
      <section className="marquee"><span>◈</span> {game.message} <span>◈</span></section>
      <div className="game-grid">
        <aside className="oracle">
          <div className="halo">◉</div>
          <div className="face">◔</div>
          <h2>SHAI HULUD</h2>
          <p>THE TOKEN SULTAN</p>
          <div className="speech">"Bring me clean prompts,<br/>and I shall bring wonders."</div>
          <button className="broadcast" disabled={game.score < 100} onClick={() => action('broadcast')}>
            ⌁ BROADCAST CALM<br/><small>100 REPUTATION</small>
          </button>
        </aside>
        <section className="station">
          <div className="section-label">01 / ASSEMBLE THE PROMPT</div>
          <div className="trays">
            {trayInfo.map((t, i) => (
              <div className={`tray ${t.color}`} key={t.label}>
                <div className="tray-title"><span>{t.icon}</span>{t.label}<b>{game.tokens[i]}/9</b></div>
                <div className="token-row">
                  {Array.from({ length: 9 }, (_, n) => (
                    <button
                      key={n}
                      disabled={n >= game.tokens[i] || game.gameOver}
                      className={n < game.tokens[i] ? 'token' : 'token empty'}
                      onClick={() => action('select', i)}
                    >
                      {t.icon}
                    </button>
                  ))}
                </div>
                <button className="refill" onClick={() => action('refill', i)}>REFILL TRAY</button>
              </div>
            ))}
          </div>
          <div className="prompt">
            <div>
              <span className="section-label">CURRENT PROMPT · {game.selected.length}/9 LAYERS</span>
              <div className="layers">
                {game.selected.length
                  ? game.selected.map((n, i) => <span key={i} className={trayInfo[n].color}>{trayInfo[n].icon}</span>)
                  : <i>SELECT TOKEN LAYERS ABOVE</i>}
              </div>
            </div>
            <div className="prompt-actions">
              <button onClick={() => action('clear')}>CLEAR</button>
              <button className="ship" onClick={() => action('serve')}>SHIP TASK ↗</button>
            </div>
          </div>
        </section>
        <aside className="queue">
          <div className="section-label">02 / CLIENT QUEUE <b>{game.queue.length}/5</b></div>
          {game.queue.map(task => (
            <article className="client" key={task.id}>
              <div className="avatar">{task.name.slice(0, 1)}</div>
              <div>
                <strong>{task.name}</strong>
                <p>{task.request}</p>
                <div className="need">
                  NEEDS {task.needs.map((n, x) => (
                    <span key={x} className={trayInfo[x].color}>{trayInfo[x].icon}×{n}</span>
                  ))}
                </div>
              </div>
              <div className="patience"><i style={{ height: `${Math.max(0, task.patience)}%` }} /></div>
            </article>
          ))}
          {!game.queue.length && <div className="empty-queue">AWAITING TRANSMISSIONS...</div>}
        </aside>
      </div>
      {game.gameOver && (
        <div className="gameover">
          <div>
            <h2>THE QUEUE HAS RIOTED</h2>
            <p>Final reputation: {game.score}</p>
            <button onClick={onReset}>REBOOT EMPORIUM</button>
          </div>
        </div>
      )}
    </>
  )
}
