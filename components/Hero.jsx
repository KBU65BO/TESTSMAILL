import { Link } from 'react-router-dom'
import { site } from '../data/site.js'

export default function Hero(){
  return (
    <section className="hero">
      <div className="container">
        <div className="stack">
          <div className="eyebrow"><span>Modern dental clinic in Pattaya</span></div>
          <h1 className="title">Clean, calm & confident smiles — by an experienced multi‑specialty team</h1>
          <p className="lead">{site.tagline}</p>
          <div className="cta">
            <Link to="/appointment" className="btn">Book / Get a quote</Link>
            <a href={`tel:${site.phoneHref}`} className="btn ghost">Call {site.phone}</a>
          </div>
          <div className="chips">
            <span className="chip">Veneers</span>
            <span className="chip">Implants</span>
            <span className="chip">Crowns & Bridges</span>
            <span className="chip">Whitening</span>
            <span className="chip">Fillings & Cleaning</span>
          </div>
        </div>
      </div>
    </section>
  )
}
