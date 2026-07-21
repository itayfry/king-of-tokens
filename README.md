# King of Tokens

A fast, local parody game about serving AI tasks from Shai Hulud's task emporium. Assemble the requested Vision, Reasoning, and Voice layers before impatient clients abandon the queue.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. The React client proxies `/api` calls to the Node server on port `3001`.

## Gameplay operations upgrade

This branch adds a review-friendly, end-to-end feature set:

- Difficulty profiles that change client arrival and patience drain rates.
- A persistent recent-ship history in the local JSON database.
- A health endpoint for quick service checks.
- Extracted, tested recipe helpers.
- A player-facing operations panel for difficulty and task history.

## Useful commands

```bash
npm run build  # production client build
npm test       # server rule tests
npm run server # run the API only
```

Runtime game state is stored locally in `server/data/db.json` and is intentionally ignored by Git.
