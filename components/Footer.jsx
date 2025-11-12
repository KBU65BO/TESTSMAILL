import { Link } from 'react-router-dom'
import { site } from '../data/site.js'

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid cols-3">
          <div>
            <h4>Dental Smile Pattaya</h4>
            <p className="small">{site.tagline}</p>
            <div className="stack" style={{marginTop:12}}>
              <div><span className="chip">Update</span> <span className="small">Moved to new office {site.movedSince}</span></div>
              <div className="small"><strong>Address:</strong> {site.addressNew}</div>
              <div className="small"><strong>Phone:</strong> <a href={`tel:${site.phoneHref}`}>{site.phone}</a></div>
              <div className="small"><strong>Email:</strong> <a href={`mailto:${site.email}`}>{site.email}</a></div>
            </div>
          </div>
          <div>
            <h4>Treatments</h4>
            <ul className="stack" style={{margin:0, padding:0, listStyle:'none'}}>
              <li><Link to="/treatments/general-dentistry">General Dentistry</Link></li>
              <li><Link to="/treatments/periodontics">Periodontics</Link></li>
              <li><Link to="/treatments/restoration">Restorative</Link></li>
              <li><Link to="/treatments/veneer">Veneers</Link></li>
              <li><Link to="/treatments/implant">Dental Implants</Link></li>
              <li><Link to="/treatments/all-on-4">All‑on‑4</Link></li>
            </ul>
          </div>
          <div>
            <h4>Map</h4>
            <iframe
              className="map"
              title="Google Map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${site.coords.lat},${site.coords.lng}&hl=en&z=16&output=embed`}
            ></iframe>
          </div>
        </div>
        <div className="copy">© {new Date().getFullYear()} Dental Smile Pattaya. Mockup UI by React.</div>
      </div>
    </footer>
  )
}
