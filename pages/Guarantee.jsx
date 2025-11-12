import Section from '../components/Section.jsx'
import Card from '../components/Card.jsx'
import { warranty, warrantyNotes } from '../data/site.js'

export default function Guarantee(){
  return (
    <Section title="Treatment Guarantee" desc="Summary adapted from the clinic's original guarantee page.">
      <div className="grid cols-3">
        {warranty.map((w,i)=>(
          <Card key={i} title={w.name}>
            <div className="badge">Warranty {w.years} years</div>
            <div className="small" style={{marginTop:8}}>
              Applies when oral hygiene and periodic recall visits are maintained.
            </div>
          </Card>
        ))}
      </div>
      <hr className="sep" />
      <div className="stack">
        <div className="small"><strong>Important notes:</strong></div>
        <ul className="small">
          {warrantyNotes.map((n,i)=>(<li key={i}>{n}</li>))}
        </ul>
      </div>
    </Section>
  )
}
