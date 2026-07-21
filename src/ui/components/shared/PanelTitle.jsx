export function PanelTitle({ eyebrow, title, subtitle }) {
  return (
    <div className="panel-title">
      {eyebrow && <span className="section-label">{eyebrow}</span>}
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </div>
  )
}
