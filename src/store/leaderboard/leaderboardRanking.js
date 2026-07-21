export function rankByBalance(entries) {
  return [...entries]
    .sort((a, b) => b.balance - a.balance)
    .map((entry, index) => ({ ...entry, rank: index + 1 }))
}

export function topN(entries, n = 10) {
  return rankByBalance(entries).slice(0, n)
}
