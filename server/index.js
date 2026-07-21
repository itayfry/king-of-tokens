import http from 'node:http'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createHistoryEntry, difficultyProfiles, matchesRecipe } from './game-utils.js'

const root = dirname(fileURLToPath(import.meta.url))
const dbPath = join(root, 'data', 'db.json')
const now = () => Date.now()
const taskTypes = [
  ['Pixel Prophet', 'Generate a neon desert image', 'image', [3, 1, 2]],
  ['Quiz Wizard', 'Create a 7-question trivia quiz', 'quiz', [1, 3, 2]],
  ['Inbox Oracle', 'Summarize this chaotic email', 'summary', [2, 2, 3]],
  ['Spreadsheet Sage', 'Clean up my Q3 numbers', 'sheet', [2, 3, 1]],
  ['Code Goblin', 'Explain this mysterious error', 'code', [3, 2, 1]],
  ['Brand Alchemist', 'Write a launch tagline', 'copy', [1, 2, 3]]
]

const freshGame = () => ({
  score: 0, tokens: [9, 9, 9], queue: [], selected: [], lastSpawn: now(), startedAt: now(), gameOver: false, difficulty: 'standard', history: [], message: 'THE ORACLE IS ONLINE. ACCEPT A TASK.', highScores: []
})
let db = { game: freshGame(), highScores: [] }

async function load() { try { db = JSON.parse(await readFile(dbPath, 'utf8')) } catch { await persist() } }
async function persist() { await mkdir(dirname(dbPath), { recursive: true }); await writeFile(dbPath, JSON.stringify(db, null, 2)) }
function newTask() {
  const [name, request, kind, needs] = taskTypes[Math.floor(Math.random() * taskTypes.length)]
  return { id: `${now()}-${Math.random().toString(36).slice(2, 6)}`, name, request, kind, needs, patience: 100, createdAt: now() }
}
function tick() {
  const g = db.game
  if (g.gameOver) return
  const elapsed = now() - g.startedAt
  const profile = difficultyProfiles[g.difficulty] || difficultyProfiles.standard
  const rate = Math.max(1600, (5600 - Math.floor(elapsed / 7000) * 260) * profile.spawnMultiplier)
  if (now() - g.lastSpawn > rate && g.queue.length < 5) { g.queue.push(newTask()); g.lastSpawn = now() }
  g.queue.forEach(t => { t.patience -= 1.5 * profile.patienceDrain })
  if (g.queue.some(t => t.patience <= 0)) { g.gameOver = true; g.message = 'CONTEXT WINDOW COLLAPSED. A CLIENT HAS LEFT.' }
}
function publicState() { tick(); return { ...db.game, difficulties: difficultyProfiles, serverTime: now() } }
function json(res, status, body) { res.writeHead(status, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)) }

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost:3001')
  if (req.method === 'GET' && url.pathname === '/api/state') return json(res, 200, publicState())
  if (req.method === 'GET' && url.pathname === '/api/health') return json(res, 200, { status: 'ok', updatedAt: now() })
  if (req.method === 'POST' && url.pathname === '/api/reset') { db.game = freshGame(); db.game.queue = [newTask(), newTask()]; await persist(); return json(res, 200, publicState()) }
  if (req.method === 'POST' && url.pathname === '/api/action') {
    let body = ''; for await (const c of req) body += c
    const { type, value } = JSON.parse(body || '{}'); const g = db.game; tick()
    if (g.gameOver) return json(res, 200, publicState())
    if (type === 'select' && g.selected.length < 9) { g.selected.push(value); g.message = 'TOKEN LAYER ADDED.' }
    if (type === 'clear') { g.selected = []; g.message = 'PROMPT DISCARDED.' }
    if (type === 'difficulty' && difficultyProfiles[value]) { g.difficulty = value; g.message = `DIFFICULTY SET TO ${difficultyProfiles[value].label}.` }
    if (type === 'refill') { g.tokens = g.tokens.map((v, i) => i === value ? 9 : v); g.message = 'TOKEN TRAY REFILLED.' }
    if (type === 'broadcast' && g.score >= 100) { g.queue.forEach(t => t.patience = 100); g.score -= 100; g.message = 'MYSTICAL STATUS UPDATE: EVERYONE CALMS DOWN.' }
    if (type === 'serve') {
      const task = g.queue[0]
      if (!task) g.message = 'NO TASKS IN THE QUEUE.'
      else {
        if (!matchesRecipe(g.selected, task.needs)) g.message = 'HALLUCINATION! THAT PROMPT DOES NOT MATCH.'
        else if (task.needs.some((n, i) => g.tokens[i] < n)) g.message = 'OUT OF TOKENS. REFILL A TRAY.'
        else { g.tokens = g.tokens.map((v, i) => v - task.needs[i]); g.queue.shift(); g.selected = []; g.score += 25; g.history = [createHistoryEntry(task, 25), ...g.history].slice(0, 5); g.message = `SHIPPED: ${task.name.toUpperCase()}. +25 CREDIT.` }
      }
    }
    await persist(); return json(res, 200, publicState())
  }
  json(res, 404, { error: 'Not found' })
})
await load()
server.listen(3001, () => console.log('King of Tokens API: http://localhost:3001'))
