export function SoftButton({ children, onClick, disabled, className = '' }) {
  return (
    <button type="button" className={`soft-btn ${className}`} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  )
}
