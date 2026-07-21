import { PriceTag } from './PriceTag.jsx'
import { BuyButton } from './BuyButton.jsx'
import { canAfford } from '../../../game/economy/canAfford.js'
import { ownsItem } from '../../../game/cosmetics/ownedItems.js'

export function ShopItemCard({ item, onBuy, onQuickBuy }) {
  const owned = ownsItem(item.id)
  const afford = canAfford(item.price)
  return (
    <article className="shop-card">
      <div className="shop-sprite" data-sprite={item.spriteId} />
      <h3>{item.name}</h3>
      <PriceTag price={item.price} />
      <div className="shop-card-actions">
        <BuyButton disabled={!afford} onClick={() => onBuy(item.id)} label={owned ? 'Buy again' : 'Buy'} />
        {owned && (
          <BuyButton className="ghost" onClick={() => onQuickBuy(item.id)} label="Quick buy" />
        )}
      </div>
    </article>
  )
}
