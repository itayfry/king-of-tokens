import { formatRank } from '../../../utils/formatting/formatRank.js'
import { formatTokenAmount } from '../../../utils/formatting/formatTokenAmount.js'

export function LeaderboardRow({ entry, highlight }) {
  return (
    <li className={`lb-row ${highlight ? 'you' : ''}`}>
      <span className="lb-rank">{formatRank(entry.rank)}</span>
      <span className="lb-name">{entry.name}</span>
      <span className="lb-bal">{formatTokenAmount(entry.balance)}</span>
    </li>
  )
}
