import { Link, NavLink } from 'react-router-dom'
import { site } from '../data/site.js'

export default function Navbar(){
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Dental Smile Pattaya - home">
          <span className="dot" />
          <span>Dental Smile Pattaya</span>
        </Link>
        <div className="links">
          <NavLink to="/services">Services & Prices</NavLink>
          <NavLink to="/guarantee">Guarantee</NavLink>
          <NavLink to="/team">Team</NavLink>
          <NavLink to="/facility">Clinic</NavLink>
          <NavLink to="/appointment">Appointment</NavLink>
          <NavLink to="/testimonials">Testimonials</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/map">Map</NavLink>
        </div>
        <a className="btn" href={`tel:${site.phoneHref}`} aria-label="Call">
          Call {site.phone}
        </a>
      </div>
    </nav>
  )
}
