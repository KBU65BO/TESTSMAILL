export default function Section({title, desc, children, id}){
  return (
    <section className="section" id={id}>
      <div className="container">
        {title && <h2 className="title">{title}</h2>}
        {desc && <p className="small" style={{maxWidth:760}}>{desc}</p>}
        {children}
      </div>
    </section>
  )
}
