import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="container" style={{padding:'60px 0'}}>
      <h2>Page not found</h2>
      <p className="small">The link might be outdated or renamed.</p>
      <Link to="/" className="btn">Back to home</Link>
    </div>
  )
}
