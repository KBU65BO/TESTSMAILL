import Hero from '../components/Hero.jsx'
import Banner from '../components/Banner.jsx'
import Section from '../components/Section.jsx'
import Card from '../components/Card.jsx'
import { site } from '../data/site.js'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div>
      <Banner />
      <Hero />
      <Section title="Why patients choose us" desc="One place for veneers, implants, crowns & bridges, whitening, fillings — with multidisciplinary dentists and attentive care.">
        <div className="grid cols-4">
          {site.whyUs.map((x, i)=>(
            <Card key={i} title={null}>
              <div style={{display:'flex', alignItems:'flex-start', gap:12}}>
                <div style={{width:14, height:14, borderRadius:999, background:'var(--brand)', marginTop:6}} />
                <div>{x}</div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Popular services">
        <div className="grid cols-4">
          {[
            {name:'Veneers', path:'/treatments/veneer'},
            {name:'Dental Implants', path:'/treatments/implant'},
            {name:'Crowns & Bridges', path:'/treatments/restoration'},
            {name:'Teeth Whitening', path:'/services#pricing'},
          ].map((s)=>(
            <Card key={s.name} title={s.name} footer={<Link className="btn" to={s.path}>View details</Link>}>
              <div style={{height:140, borderRadius:12, background:'linear-gradient(180deg, #eef2ff, #e0f2fe)'}} />
              <div className="small" style={{marginTop:8}}>Clean, modern, bright aesthetic</div>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Contact & Directions">
        <div className="grid cols-2">
          <Card title="Address & Contact">
            <div className="stack">
              <div><strong>Address:</strong> {site.addressNew}</div>
              <div><strong>Phone:</strong> <a href={`tel:${site.phoneHref}`}>{site.phone}</a></div>
              <div><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></div>
              <div className="small">Previous location: {site.addressOld}</div>
            </div>
          </Card>
          <Card title="Map">
            <iframe className="map" title="Google Map" loading="lazy" src={`https://www.google.com/maps?q=${site.coords.lat},${site.coords.lng}&hl=en&z=16&output=embed`}></iframe>
          </Card>
        </div>
      </Section>
    </div>
  )
}
