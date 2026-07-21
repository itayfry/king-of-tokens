import { ShopItemCard } from './ShopItemCard.jsx'
import { EmptyState } from '../shared/EmptyState.jsx'

export function ShopGrid({ items, onBuy, onQuickBuy }) {
  if (!items.length) return <EmptyState message="No cosmetics in this aisle." />
  return (
    <div className="shop-grid">
      {items.map(item => (
        <ShopItemCard key={item.id} item={item} onBuy={onBuy} onQuickBuy={onQuickBuy} />
      ))}
    </div>
  )
}
