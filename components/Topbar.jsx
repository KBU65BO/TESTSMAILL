import { site } from '../data/site.js'
export default function Topbar(){
  return (
    <div className="topbar">
      <div className="container inner">
        <div>Welcome to Dental Smile Pattaya</div>
        <div className="links">
          <a href={`tel:${site.phoneHref}`}><strong>Call:</strong> {site.phone}</a>
          <a href={`mailto:${site.email}`}><strong>Email:</strong> {site.email}</a>
        </div>
      </div>
    </div>
  )
}
