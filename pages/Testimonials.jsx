import Section from '../components/Section.jsx'
import TestimonialsGrid from '../components/Testimonials.jsx'

export default function Testimonials(){
  return (
    <Section title="Testimonials & Results">
      <div className="small">Video embeds and before/after gallery can be added here.</div>
      <div className="card" style={{margin:'12px 0'}}>
        <div className="small">YouTube embed placeholder</div>
        <div style={{height:260, borderRadius:12, background:'#e2e8f0'}} />
      </div>
      <TestimonialsGrid />
    </Section>
  )
}
