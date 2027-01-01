import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUp, BadgeCheck, ChevronDown, Clock, Facebook, Instagram, Linkedin, Mail, Menu, MessageCircle, Phone, Send, Twitter, X, Layers } from 'lucide-react'
import { navLinks, companyLinks } from '../data/navigation.js'
import { services } from '../data/services.js'
import { site, tel, mailto, wa } from '../data/site.js'
import { clean } from '../data/seo.js'
import { Defs } from './Art.jsx'
import { Btn, Ribbon } from './Ui.jsx'

const Logo = () => (
  <Link to="/" className="logo" aria-label="DevHouse Technologies, home">
    <span className="mk" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M8 5h15c11 0 18 8 18 19s-7 19-18 19H8V29l9 5h5c6 0 9-4 9-10s-3-10-9-10h-5L8 19Z" fill="url(#g-f)" /><path d="M8 19l12 5-12 5Z" fill="#7c3aed" /></svg></span>
    <span><b>Dev<i>House</i></b><small>Professional IT Company</small></span>
  </Link>
)

let contactToolRegistered = false

function AgentTools() {
  const navigate = useNavigate()
  useEffect(() => {
    const manager = window.toolManager
    if (!manager || typeof manager.registerTool !== 'function' || contactToolRegistered) return

    contactToolRegistered = true
    const register = async () => {
      try {
        await manager.registerTool({
          name: 'open-contact-form',
          naturalLanguageProperties: {
            title: 'Open the DevHouse contact form',
            description: 'Open the public contact form. The visitor reviews and submits the form themselves; this tool does not send messages.',
            inputSchema: { type: 'object', properties: {}, additionalProperties: false },
            outputSchema: {
              type: 'object',
              properties: {
                path: { type: 'string' },
                manualSubmitRequired: { type: 'boolean' },
              },
              required: ['path', 'manualSubmitRequired'],
            },
          },
          async execute() {
            navigate('/contact/')
            return { path: '/contact/', manualSubmitRequired: true }
          },
        })
      } catch (error) {
        contactToolRegistered = false
        console.error('Could not register the WebMCP contact-form tool.', error)
      }
    }
    void register()
  }, [navigate])
  return null
}

function Header() {
  const { pathname } = useLocation()
  const at = clean(pathname)
  const [open, setOpen] = useState(false)
  const [shut, setShut] = useState(false)
  const [down, setDown] = useState(false)
  const menuRef = useRef(null)
  const triggerRef = useRef(null)
  const wasOpen = useRef(false)
  useEffect(() => { setOpen(false); setShut(true); const id = setTimeout(() => setShut(false), 350); return () => clearTimeout(id) }, [pathname])
  useEffect(() => { const f = () => setDown(scrollY > 40); f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  useEffect(() => {
    if (!open) {
      if (wasOpen.current) triggerRef.current?.focus()
      wasOpen.current = false
      return
    }
    wasOpen.current = true
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimeout = setTimeout(() => {
      menuRef.current?.querySelector('button')?.focus()
    }, 0)
    const focusable = () => [...(menuRef.current?.querySelectorAll('a[href], button:not([disabled])') || [])]
    const k = e => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key !== 'Tab') return
      const items = focusable()
      if (!items.length) return
      if (e.shiftKey && document.activeElement === items[0]) {
        e.preventDefault()
        items[items.length - 1].focus()
      } else if (!e.shiftKey && document.activeElement === items[items.length - 1]) {
        e.preventDefault()
        items[0].focus()
      }
    }
    addEventListener('keydown', k)
    return () => {
      clearTimeout(focusTimeout)
      removeEventListener('keydown', k)
      document.body.style.overflow = previousOverflow
    }
  }, [open])
  const on = h => (h === '/' ? at === '/' : at.startsWith(h))
  return (
    <>
      <div className="strip"><div className="wrap">
        <a href={mailto}><Mail size={15} aria-hidden="true" />{site.email}</a>
        <a href={tel}><Phone size={15} aria-hidden="true" />{site.phone}</a>
        <span><Clock size={15} aria-hidden="true" />Reply within <b>24 hours</b></span>
        <span><Layers size={15} aria-hidden="true" />Design, development and video from <b>one team</b></span>
        <span><BadgeCheck size={15} aria-hidden="true" />Post-launch support</span>
      </div></div>
      <header className={`hd ${down ? 'down' : ''}`}><div className="wrap">
        <Logo />
        <nav className="nav" aria-label="Main">{navLinks.map(l => (
          <div key={l.href} className={l.mega ? `dd ${shut ? 'shut' : ''}` : undefined}>
            <Link to={l.href} className={on(l.href) ? 'on' : undefined} aria-current={at === l.href ? 'page' : undefined}>{l.label}{l.mega && <ChevronDown size={16} aria-hidden="true" />}</Link>
            {l.mega && <div className="mega">
              {services.map(s => <Link key={s.id} to={s.href} className="mg"><span className="tile"><s.icon size={20} aria-hidden="true" /></span><span><b>{s.title}</b><small>{s.capabilities.slice(0, 3).join(', ')}</small></span></Link>)}
              <div className="mg-c"><b>Not sure where to start?</b><p>See how a project runs, from the first call to handover.</p><Btn to="/our-process/" kind="sm">Our process</Btn></div>
            </div>}
          </div>))}
        </nav>
        <Btn to="/contact/" kind="pill" icon={Send} arrow={false}>Get a Quote</Btn>
        <button ref={triggerRef} className="burger" aria-label="Open menu" aria-controls="mobile-navigation" aria-expanded={open} onClick={() => setOpen(true)}><Menu size={30} /></button>
      </div></header>
      <div ref={menuRef} id="mobile-navigation" className={`mnav ${open ? 'open' : ''}`} role="dialog" aria-label="Site navigation" aria-modal={open ? 'true' : undefined} inert={open ? undefined : ''}>
        <div className="mn-t"><Logo /><button aria-label="Close menu" onClick={() => setOpen(false)}><X size={26} /></button></div>
        <nav aria-label="Mobile">{navLinks.map(l => <div key={l.href}><Link to={l.href} className={on(l.href) ? 'on' : undefined} aria-current={at === l.href ? 'page' : undefined}>{l.label}<ArrowRight size={18} aria-hidden="true" /></Link>{l.mega && <div className="mn-s">{services.map(s => <Link key={s.id} to={s.href}>{s.title}</Link>)}</div>}</div>)}</nav>
        <Btn to="/contact/" icon={Send}>Get a Quote</Btn>
      </div>
    </>
  )
}

function Footer() {
  const soc = [[Linkedin, 'linkedin', 'LinkedIn'], [Instagram, 'instagram', 'Instagram'], [Facebook, 'facebook', 'Facebook'], [Twitter, 'twitter', 'Twitter']].filter(x => site.social[x[1]])
  return (
    <footer className="ft"><Ribbon kind="card" /><div className="ft-g">
      <div><Logo /><p>A professional IT company delivering website design, mobile app design, web development and video services.</p>
        <div className="soc"><a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><MessageCircle size={20} /></a><a href={tel} aria-label="Call us"><Phone size={20} /></a><a href={mailto} aria-label="Email us"><Mail size={20} /></a>
          {soc.map(([I, k, n]) => <a key={k} href={site.social[k]} target="_blank" rel="noopener noreferrer" aria-label={n}><I size={20} /></a>)}</div></div>
      <nav aria-label="Services"><b>Services</b>{services.map(s => <Link key={s.id} to={s.href}>{s.title}</Link>)}</nav>
      <nav aria-label="Company"><b>Company</b>{companyLinks.map(l => <Link key={l.href} to={l.href}>{l.label}</Link>)}</nav>
      <div><b>Contact Us</b><a href={mailto}><Mail size={17} aria-hidden="true" />{site.email}</a><a href={tel}><Phone size={17} aria-hidden="true" />{site.phone}</a><span><Clock size={17} aria-hidden="true" />Reply within 24 hours</span></div>
    </div>
      <div className="ft-b"><span suppressHydrationWarning>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span><nav aria-label="Legal"><Link to="/privacy-policy/">Privacy Policy</Link><Link to="/terms-and-conditions/">Terms &amp; Conditions</Link></nav></div>
    </footer>
  )
}

function Float() {
  const [up, setUp] = useState(false)
  useEffect(() => { const f = () => setUp(scrollY > 900); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f) }, [])
  return <div className="float">
    <button className={up ? 'show' : ''} tabIndex={up ? 0 : -1} aria-label="Back to top" onClick={() => scrollTo({ top: 0 })}><ArrowUp size={22} /></button>
    <a href={wa()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp"><MessageCircle size={27} /></a>
  </div>
}

export default function Layout({ children }) {
  const { pathname } = useLocation()
  /* scroll reveal: anything with data-r slides in once */
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target) } }), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('[data-r]:not([data-in])').forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [pathname])
  return <><a href="#main" className="skip">Skip to content</a><Defs /><AgentTools /><Header /><main id="main" key={pathname} tabIndex="-1">{children}</main><Footer /><Float /></>
}
