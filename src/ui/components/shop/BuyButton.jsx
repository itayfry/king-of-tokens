import { SoftButton } from '../shared/SoftButton.jsx'

export function BuyButton({ onClick, disabled, label = 'Buy' }) {
  return (
    <SoftButton className="buy-btn" disabled={disabled} onClick={onClick}>
      {label}
    </SoftButton>
  )
}
