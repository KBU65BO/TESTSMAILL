import Section from '../components/Section.jsx'
import MapEmbed from '../components/MapEmbed.jsx'
import { site } from '../data/site.js'

export default function MapPage(){
  return (
    <Section title="Map & Directions">
      <div className="card">
        <div className="small" style={{marginBottom:8}}>
          Coords: {site.coords.lat}, {site.coords.lng} (open in Google Maps for navigation)
        </div>
        <MapEmbed lat={site.coords.lat} lng={site.coords.lng} />
      </div>
      <div className="small" style={{marginTop:8}}>Previous address: {site.addressOld}</div>
    </Section>
  )
}
