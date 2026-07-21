export function ShopNotice({ message }) {
  if (!message) return null
  return <div className="shop-notice">{message}</div>
}
