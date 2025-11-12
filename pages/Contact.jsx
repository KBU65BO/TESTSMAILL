import Section from '../components/Section.jsx'
import Card from '../components/Card.jsx'
import MapEmbed from '../components/MapEmbed.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { site } from '../data/site.js'

export default function Contact(){
  return (
    <Section title="Contact us" desc="Located on Pattaya 3rd. Road at the South Pattaya corner, ~700 m from Walking Street.">
      <div className="grid cols-2">
        <Card title="Send us a message">
          <ContactForm />
        </Card>
        <Card title="Clinic address">
          <div className="stack">
            <div><strong>Address:</strong> {site.addressNew}</div>
            <div><strong>Phone:</strong> <a href={`tel:${site.phoneHref}`}>{site.phone}</a></div>
            <div><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></div>
            <MapEmbed lat={site.coords.lat} lng={site.coords.lng} />
          </div>
        </Card>
      </div>
    </Section>
  )
}
