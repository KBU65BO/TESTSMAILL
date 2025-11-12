import Section from '../components/Section.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { site } from '../data/site.js'

export default function Appointment(){
  return (
    <Section title="Book an Appointment">
      <div className="grid cols-2">
        <div className="card">
          <ContactForm />
        </div>
        <div className="card">
          <h3 style={{marginTop:0}}>Quick contact</h3>
          <div className="stack">
            <div><strong>Phone:</strong> <a href={`tel:${site.phoneHref}`}>{site.phone}</a></div>
            <div><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></div>
            <div><strong>Address:</strong> {site.addressNew}</div>
            <div className="small">Or send the form — we typically respond within 48 hours.</div>
          </div>
        </div>
      </div>
    </Section>
  )
}
