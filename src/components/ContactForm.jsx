import { useState } from 'react'
import { AlertCircle, CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react'
import { services } from '../data/services.js'
import { site, wa } from '../data/site.js'

const budgets = ['Under $500', '$500 – $1,000', '$1,000 – $3,000', '$3,000 – $5,000', '$5,000+', 'Not sure yet']
const blank = { name: '', email: '', phone: '', service: '', budget: '', message: '' }

const F = ({ id, label, req, err, children, wide }) => (
  <div className={wide ? 'fw' : undefined}><label htmlFor={id}>{label}{req && ' *'}</label>{children}{err && <p className="er" id={id + '-e'}><AlertCircle size={14} aria-hidden="true" />{err}</p>}</div>
)

export default function ContactForm({ service = '' }) {
  const [v, setV] = useState({ ...blank, service })
  const [e, setE] = useState({})
  const [state, setState] = useState('edit') // edit | sending | handoff | sent | failed
  const bind = k => ({ id: 'f-' + k, name: k, value: v[k], onChange: x => { setV({ ...v, [k]: x.target.value }); setE({ ...e, [k]: undefined }) }, 'aria-invalid': !!e[k], 'aria-describedby': e[k] ? `f-${k}-e` : undefined })
  const text = `Hi DevHouse,\n\nName: ${v.name}\nEmail: ${v.email}${v.phone && `\nPhone: ${v.phone}`}\nService: ${v.service}${v.budget && `\nBudget: ${v.budget}`}\n\n${v.message}`

  const submit = async ev => {
    ev.preventDefault()
    const x = {}
    if (!v.name.trim()) x.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) x.email = 'Enter a valid email, like mohan.webdev123@gmail.com.'
    if (!v.service) x.service = 'Choose a service.'
    if (!v.message.trim()) x.message = 'Tell us a little about your project.'
    setE(x)
    const first = Object.keys(x)[0]
    if (first) return document.getElementById('f-' + first).focus()
    if (!site.formEndpoint) return setState('handoff')
    setState('sending')
    try {
      const res = await fetch(site.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(v) })
      if (!res.ok) throw 0
      setState('sent')
    } catch { setState('failed') }
  }

  if (state !== 'edit' && state !== 'sending') return (
    <div className="form done" role="status">
      <span className="tile big">{state === 'failed' ? <AlertCircle size={30} /> : <CheckCircle2 size={30} />}</span>
      <h2>{{ sent: 'Message sent', handoff: 'Your message is ready', failed: 'The message did not go through' }[state]}</h2>
      <p>{{ sent: "Thank you. We'll get back to you within 24 hours.", handoff: 'Choose how to send it. It opens filled in, and you press send.', failed: 'Your details are still here. Send them by WhatsApp or email instead.' }[state]}</p>
      {state !== 'sent' && <div className="acts"><a className="btn" href={wa(text)} target="_blank" rel="noopener noreferrer"><MessageCircle size={20} />Send on WhatsApp</a><a className="btn line" href={`mailto:${site.email}?subject=${encodeURIComponent('Project enquiry: ' + v.service)}&body=${encodeURIComponent(text)}`}><Mail size={20} />Send by email</a></div>}
      <button className="lk" onClick={() => { if (state === 'sent') setV({ ...blank }); setState('edit') }}>{state === 'sent' ? 'Send another message' : 'Edit my message'}</button>
    </div>
  )
  return (
    <form className="form" onSubmit={submit} noValidate aria-labelledby="contact-form-title">
      <div className="fw fh"><span className="tile"><Mail size={22} aria-hidden="true" /></span><div><h2 id="contact-form-title">Tell us about your project</h2><p>We reply within 24 hours.</p></div></div>
      <F id="f-name" label="Full name" req err={e.name}><input required autoComplete="name" {...bind('name')} /></F>
      <F id="f-email" label="Email" req err={e.email}><input required type="email" autoComplete="email" {...bind('email')} /></F>
      <F id="f-phone" label="Phone"><input type="tel" autoComplete="tel" {...bind('phone')} /></F>
      <F id="f-service" label="Service" req err={e.service}><select required {...bind('service')}><option value="">Select a service</option>{services.map(s => <option key={s.id}>{s.title}</option>)}</select></F>
      <F id="f-budget" label="Budget (optional)" wide><select {...bind('budget')}><option value="">Select a range</option>{budgets.map(b => <option key={b}>{b}</option>)}</select></F>
      <F id="f-message" label="Project details" req err={e.message} wide><textarea required rows="4" {...bind('message')} /></F>
      <button className="btn fw" disabled={state === 'sending'}><Send size={19} aria-hidden="true" />{state === 'sending' ? 'Sending…' : 'Send Message'}</button>
    </form>
  )
}
