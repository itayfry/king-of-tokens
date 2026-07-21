import { describe, it, expect } from 'vitest'
import { rankByBalance, topN } from './leaderboardRanking.js'

const entries = [
  { name: 'A', balance: 10 },
  { name: 'B', balance: 50 },
  { name: 'C', balance: 30 }
]

describe('leaderboardRanking', () => {
  it('ranks entries by balance descending', () => {
    expect(rankByBalance(entries).map(e => e.name)).toEqual(['B', 'C', 'A'])
  })

  it('assigns 1-based rank numbers', () => {
    expect(rankByBalance(entries).map(e => e.rank)).toEqual([1, 2, 3])
  })

  it('topN caps the result size', () => {
    expect(topN(entries, 2)).toHaveLength(2)
  })
})
