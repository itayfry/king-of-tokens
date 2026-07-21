import { LeaderboardRow } from './LeaderboardRow.jsx'
import { EmptyState } from '../shared/EmptyState.jsx'

export function LeaderboardList({ entries, currentName }) {
  if (!entries.length) return <EmptyState message="No challengers yet." />
  return (
    <ol className="lb-list">
      {entries.map(entry => (
        <LeaderboardRow key={entry.name} entry={entry} highlight={entry.name === currentName} />
      ))}
    </ol>
  )
}
