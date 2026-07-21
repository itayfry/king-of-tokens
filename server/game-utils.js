export const difficultyProfiles = {
  relaxed: { label: 'RELAXED', spawnMultiplier: 1.35, patienceDrain: 0.8 },
  standard: { label: 'STANDARD', spawnMultiplier: 1, patienceDrain: 1 },
  intense: { label: 'INTENSE', spawnMultiplier: 0.72, patienceDrain: 1.35 }
}

export function countLayers(selected = []) {
  return [0, 1, 2].map(index => selected.filter(layer => layer === index).length)
}

export function matchesRecipe(selected, needs) {
  return JSON.stringify(countLayers(selected)) === JSON.stringify(needs)
}

export function createHistoryEntry(task, score) {
  return { id: task.id, name: task.name, kind: task.kind, score, completedAt: Date.now() }
}
