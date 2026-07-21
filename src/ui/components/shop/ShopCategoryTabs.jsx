import { CATEGORIES } from '../../../data/catalog/categories.js'

const LABELS = {
  [CATEGORIES.CROWN]: 'Crowns',
  [CATEGORIES.CARD_BACK]: 'Card Backs',
  [CATEGORIES.TABLE_THEME]: 'Tables'
}

export function ShopCategoryTabs({ category, onChange }) {
  return (
    <div className="shop-cats">
      {Object.values(CATEGORIES).map(id => (
        <button key={id} type="button" className={category === id ? 'active' : ''} onClick={() => onChange(id)}>
          {LABELS[id]}
        </button>
      ))}
    </div>
  )
}
