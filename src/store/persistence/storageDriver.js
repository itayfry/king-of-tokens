const memoryFallback = new Map()

function getBackend() {
  if (typeof globalThis.localStorage !== 'undefined') return globalThis.localStorage
  return {
    getItem: key => (memoryFallback.has(key) ? memoryFallback.get(key) : null),
    setItem: (key, value) => memoryFallback.set(key, value),
    removeItem: key => memoryFallback.delete(key)
  }
}

export function readJSON(key, fallback) {
  const raw = getBackend().getItem(key)
  if (raw == null) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function writeJSON(key, value) {
  getBackend().setItem(key, JSON.stringify(value))
}

export function removeKey(key) {
  getBackend().removeItem(key)
}
