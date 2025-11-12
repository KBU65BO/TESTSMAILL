import Section from '../components/Section.jsx'
import Card from '../components/Card.jsx'

export default function Facility(){
  return (
    <Section title="Clinic & Facilities">
      <div className="grid cols-3">
        {[
          {title:'Reception & Waiting', desc:'Relaxed, bright, clean atmosphere'},
          {title:'Sterilization Room', desc:'High-standard sterilization workflow'},
          {title:'Treatment Rooms', desc:'Modern dental units with infection control'},
        ].map(item => (
          <Card key={item.title} title={item.title}>
            <div style={{height:140, borderRadius:12, background:'linear-gradient(135deg, #f8fafc, #e0f2fe)'}} />
            <div className="small" style={{marginTop:8}}>{item.desc}</div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
