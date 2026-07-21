import { useState } from 'react'
import { ScreenShell } from '../components/shared/ScreenShell.jsx'
import { PanelTitle } from '../components/shared/PanelTitle.jsx'
import { ShopCategoryTabs } from '../components/shop/ShopCategoryTabs.jsx'
import { ShopGrid } from '../components/shop/ShopGrid.jsx'
import { ShopNotice } from '../components/shop/ShopNotice.jsx'
import { CATEGORIES } from '../../data/catalog/categories.js'
import { getItemsByCategory } from '../../data/catalog/catalogIndex.js'
import { purchaseItem } from '../../game/economy/purchaseItem.js'
import { quickRepurchase } from '../../game/economy/quickRepurchase.js'
import { useForceRender } from '../hooks/useForceRender.js'

export function ShopScreen() {
  const [category, setCategory] = useState(CATEGORIES.CROWN)
  const [notice, setNotice] = useState('')
  const rerender = useForceRender()
  const items = getItemsByCategory(category)

  const handleBuy = (itemId) => {
    const result = purchaseItem(itemId)
    setNotice(result.ok ? `Purchased ${itemId}` : `Could not buy: ${result.reason}`)
    rerender()
  }

  const handleQuickBuy = (itemId) => {
    const result = quickRepurchase(itemId)
    setNotice(result.ok ? `Quick-bought ${itemId}` : `Quick buy failed: ${result.reason}`)
    rerender()
  }

  return (
    <ScreenShell className="shop-screen">
      <PanelTitle eyebrow="03 / TOKEN SHOP" title="Spend your glory" subtitle="Cosmetic crowns, card backs, and table themes." />
      <ShopNotice message={notice} />
      <ShopCategoryTabs category={category} onChange={setCategory} />
      <ShopGrid items={items} onBuy={handleBuy} onQuickBuy={handleQuickBuy} />
    </ScreenShell>
  )
}
