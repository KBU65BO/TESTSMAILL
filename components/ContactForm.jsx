import { useState } from 'react'
import { site } from '../data/site.js'

export default function ContactForm(){
  const [state, setState] = useState({ name:'', email:'', phone:'', service:'', message:'' })
  const change = e => setState(s => ({...s, [e.target.name]: e.target.value}))

  function handleSubmit(e){
    e.preventDefault()
    const subject = encodeURIComponent('Inquiry / Appointment from website')
    const body = encodeURIComponent(
      `Name: ${state.name}\nEmail: ${state.email}\nPhone/Line/WhatsApp: ${state.phone}\nInterested service: ${state.service}\n\nMessage:\n${state.message}`
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={handleSubmit} className="stack">
      <div>
        <label htmlFor="name">Full name</label>
        <input className="input" id="name" name="name" value={state.name} onChange={change} required />
      </div>
      <div className="grid cols-2">
        <div>
          <label htmlFor="email">Email</label>
          <input className="input" id="email" type="email" name="email" value={state.email} onChange={change} required />
        </div>
        <div>
          <label htmlFor="phone">Phone / Line / WhatsApp</label>
          <input className="input" id="phone" name="phone" value={state.phone} onChange={change} />
        </div>
      </div>
      <div>
        <label htmlFor="service">Interested service</label>
        <select className="input" id="service" name="service" value={state.service} onChange={change}>
          <option value="">-- Select --</option>
          {site.serviceOptions.map((s, i)=>(<option key={i}>{s}</option>))}
        </select>
      </div>
      <div>
        <label htmlFor="message">Message</label>
        <textarea className="input" id="message" name="message" rows="5" value={state.message} onChange={change} />
      </div>
      <button className="btn" type="submit">Send</button>
      <div className="small">or email us directly at <a href={`mailto:${site.email}`}>{site.email}</a></div>
    </form>
  )
}
