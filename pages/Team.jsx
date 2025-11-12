import Section from '../components/Section.jsx'
import Card from '../components/Card.jsx'
import { team } from '../data/site.js'

export default function Team(){
  return (
    <Section title="Dental Team">
      <div className="grid cols-3">
        {team.map((d, i)=>(
          <Card key={i}>
            <div style={{display:'flex', gap:16}}>
              <div style={{width:64, height:64, borderRadius:999, background:'#e0f2fe'}}/>
              <div>
                <div style={{fontWeight:700}}>{d.name}</div>
                <div className="small">{d.role}</div>
                <div className="small">{d.bio}</div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
