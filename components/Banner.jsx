import { site } from '../data/site.js'
export default function Banner(){
  return (
    <div className="card" role="status" style={{border:'1px solid rgba(37,99,235,.18)'}}>
      <strong>Update:</strong> We moved to a new office since <strong>{site.movedSince}</strong> — {site.addressNew}
    </div>
  )
}
