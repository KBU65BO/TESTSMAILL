export default function Card({title, children, footer}){
  return (
    <div className="card hover">
      {title && <h3 style={{marginTop:0}}>{title}</h3>}
      <div>{children}</div>
      {footer && <div style={{marginTop:12}}>{footer}</div>}
    </div>
  )
}
