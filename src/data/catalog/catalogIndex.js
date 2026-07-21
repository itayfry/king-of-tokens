import crownGold from './items/crown-gold.js'
import crownSilver from './items/crown-silver.js'
import crownJester from './items/crown-jester.js'
import cardbackNebula from './items/cardback-nebula.js'
import cardbackTiger from './items/cardback-tiger.js'
import cardbackClassic from './items/cardback-classic.js'
import tableEmerald from './items/table-emerald.js'
import tableSunset from './items/table-sunset.js'
import tableMidnight from './items/table-midnight.js'

export const CATALOG_ITEMS = [
  crownGold, crownSilver, crownJester,
  cardbackNebula, cardbackTiger, cardbackClassic,
  tableEmerald, tableSunset, tableMidnight
]

export function getCatalogItem(itemId) {
  return CATALOG_ITEMS.find(item => item.id === itemId)
}

export function getItemsByCategory(category) {
  return CATALOG_ITEMS.filter(item => item.category === category)
}
