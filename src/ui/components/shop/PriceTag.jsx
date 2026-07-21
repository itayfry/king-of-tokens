import { formatTokenAmount } from '../../../utils/formatting/formatTokenAmount.js'

export function PriceTag({ price }) {
  return <span className="price-tag">{formatTokenAmount(price)} tok</span>
}
