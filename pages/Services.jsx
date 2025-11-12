import Section from '../components/Section.jsx'
import PriceTable from '../components/PriceTable.jsx'
import Card from '../components/Card.jsx'
import { Link } from 'react-router-dom'

export default function Services(){
  return (
    <div>
      <Section title="Services & Prices" desc="Prices are referenced from the original clinic website and can vary depending on case complexity.">
        <div className="grid cols-3">
          {[
            {title:'General Dentistry', to:'/treatments/general-dentistry'},
            {title:'Periodontics', to:'/treatments/periodontics'},
            {title:'Restorative (Crown/Bridge/Inlay/Onlay)', to:'/treatments/restoration'},
            {title:'Veneers', to:'/treatments/veneer'},
            {title:'Dental Implants', to:'/treatments/implant'},
            {title:'All-on-4', to:'/treatments/all-on-4'},
          ].map(item => (
            <Card key={item.title} title={item.title} footer={<Link className="btn" to={item.to}>View details</Link>}>
              <div style={{height:120, borderRadius:12, background:'linear-gradient(135deg, #f8fafc, #e0f2fe)'}} />
            </Card>
          ))}
        </div>
      </Section>
      <Section id="pricing" title="Full price list by category">
        <PriceTable />
      </Section>
    </div>
  )
}
