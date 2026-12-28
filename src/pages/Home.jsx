import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Boxes, CheckCircle2, Clock, Code2, FolderCheck, LayoutTemplate, MessageSquare, Palette, Play, Quote, Route, Server, ShieldCheck, ShoppingCart, Star, Video, Workflow, Clapperboard, Sparkles, MonitorPlay, TrendingUp, Mail, Phone } from 'lucide-react'
import { Part } from '../components/Art.jsx'
import Art from '../components/Art.jsx'
import { Btn, Count, Faqs, Head, ProjectCard, Ribbon, ServiceCard } from '../components/Ui.jsx'
import { IndustryRail, TechRows, Timelines, Workspace } from '../components/Blocks.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { services } from '../data/services.js'
import { projects } from '../data/projects.js'
import { steps } from '../data/process.js'
import { generalFaqs } from '../data/faqs.js'
import { site, tel, mailto, testimonials } from '../data/site.js'

function Hero() {
  const ref = useRef(null)
  const move = e => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    ref.current.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3))
    ref.current.style.setProperty('--my', (e.clientY / innerHeight - .5).toFixed(3))
  }
  return (
    <section className="hero dk" onPointerMove={move}>
      <Ribbon kind="hero" />
      <div className="wrap hero-in">
        <div className="hero-c">
          <p className="k">Professional IT company</p>
          <h1><span>Web &amp; App Design.</span><span>Development.</span><span><em>Promo Videos.</em></span></h1>
          <p className="ld">Everything your business needs online: design, development and video, delivered by one focused team.</p>
          <div className="acts"><Btn to="/contact/">Get a Quote</Btn><Btn to="/portfolio/" kind="ghost" icon={Play} arrow={false}>View Our Work</Btn></div>
        </div>
        <div className="scene" ref={ref} aria-hidden="true">
          <div className="sc-g" />
          <Part kind="term-api" className="s-code" />
          <Part kind="web-shop" className="s-web" />
          <Part kind="vid-promo" className="s-vid" />
          <Part kind="app-health" className="s-app" />
        </div>
      </div>
      <div className="wrap"><dl className="stats">
        {[[Boxes, 4, '', 'Services', 'Design, code and video'], [FolderCheck, 12, '+', 'Projects', 'Across all four services'], [Clock, 24, '', 'Hours', 'To reply to your enquiry'], [Route, 7, '', 'Steps', 'From first call to handover']].map(([I, n, s, a, b]) => <div key={a}><I size={44} strokeWidth={1.6} aria-hidden="true" /><div><dt><Count to={n} suffix={s} /> {a}</dt><dd>{b}</dd></div></div>)}
      </dl></div>
    </section>
  )
}

export default function Home() {
  const featured = services.map(s => projects.find(p => p.categorySlug === s.id))
  const [web, app, dev, vid] = services
  return (
    <>
      <Hero />
      <section className="sec first"><div className="wrap">
        <Head k="What we do" title="Four Services," em="One Team">From the first wireframe to the launch video, your project stays with the same people.</Head>
        <div className="svs">{services.map((s, i) => <ServiceCard key={s.id} s={s} i={i} />)}</div>
        <div className="minis" data-r>
          {[[ShoppingCart, 'E-commerce Website Design', web], [LayoutTemplate, 'Landing Page Design', web], [Workflow, 'App Wireframes & User Flows', app], [Code2, 'Laravel & PHP Development', dev], [Server, 'REST API Development', dev], [Video, 'Explainer Videos', vid]].map(([I, n, s]) => <Link key={n} to={s.href}><I size={28} strokeWidth={1.7} aria-hidden="true" />{n}</Link>)}
        </div>
      </div></section>

      <section className="sec tint"><div className="wrap">
        <Head k="Industries we serve" title="Digital Products for" em="Your Industry">Every sector has different customers. We plan the screens, features and videos around yours.</Head>
        <IndustryRail />
      </div></section>

      <section className="sec"><div className="wrap"><div className="why dk" data-r>
        <Ribbon kind="card" />
        <div className="why-t"><div>
          <p className="k">Why DevHouse</p><h2 className="h2">Your Trusted <em>Digital Partner</em></h2>
          <p>DevHouse Technologies helps businesses build a strong digital presence through website design, mobile app UI/UX, web development and promotional video creation. Every project gets the same level of care, from the initial brief to the final handover.</p>
          <Btn to="/about/">About Us</Btn>
        </div><div className="why-a" aria-hidden="true"><Part kind="dash-admin" /><Part kind="app-track" /></div></div>
        <ul>{[[Palette, 'Professional Design', 'Every visual is rooted in usability and brand identity.'], [ShieldCheck, 'Quality Development', 'Clean, maintainable code, built to scale.'], [CheckCircle2, 'Responsive Solutions', 'Works on phones, tablets and desktops.'], [MessageSquare, 'Clear Communication', "You're informed at every milestone. No surprises."], [Clock, 'On-time Delivery', 'Realistic timelines, set upfront.'], [Star, 'Client Satisfaction', 'We measure success by how you feel about the result.']].map(([I, a, b]) => <li key={a}><span className="tile"><I size={22} aria-hidden="true" /></span><span><b>{a}</b><small>{b}</small></span></li>)}</ul>
      </div></div></section>

      <section className="sec flow"><Ribbon kind="flow" /><div className="wrap">
        <div className="head two" data-r><div><p className="k">Our process</p><h2 className="h2">A Simple &amp; <em>Clear Process</em></h2></div><div className="rt"><Btn to="/our-process/" kind="line">See all 7 steps</Btn></div></div>
        <ol className="steps">{steps.filter((_, i) => i !== 1).map((s, i) => <li key={s.short} data-r style={{ '--i': i }}><span className="tile"><s.icon size={24} aria-hidden="true" /></span><i aria-hidden="true">{i + 1}</i><h3>{s.short}</h3><p>{s.line}</p>{i % 3 < 2 && <span className="nx" aria-hidden="true"><ArrowRight size={16} /></span>}</li>)}</ol>
      </div></section>

      <section className="sec tight"><div className="wrap"><Workspace /></div></section>

      <section className="sec tint"><div className="wrap">
        <div className="head two" data-r><div><p className="k">Portfolio</p><h2 className="h2">Featured <em>Projects</em></h2></div><div className="rt"><Btn to="/portfolio/" kind="line">View all projects</Btn></div></div>
        <div className="pcs four">{featured.map((p, i) => <div key={p.id} data-r style={{ '--i': i }}><ProjectCard p={p} /></div>)}</div>
      </div></section>

      <section className="sec"><div className="wrap vidx">
        <div className="vx-p" data-r><Art kind="vid-promo" /></div>
        <div data-r><p className="k">Promotional videos</p><h2 className="h2">Videos That Make Your Brand <em>Unforgettable</em></h2>
          <ul className="pf">{[[Clapperboard, 'Product Videos', 'Cinematic brand stories.'], [Sparkles, 'Motion Graphics', 'Eye-catching animations.'], [MonitorPlay, 'Explainer Videos', 'Simple, clear messages.'], [TrendingUp, 'Social Content', 'Cut for each platform.']].map(([I, a, b]) => <li key={a}><span className="tile"><I size={20} aria-hidden="true" /></span><span><b>{a}</b><small>{b}</small></span></li>)}</ul>
          <Btn to={vid.href}>Explore video services</Btn></div>
      </div></section>

      <section className="sec tight"><div className="wrap">
        <Head k="Typical timelines" title="How Long Will" em="Your Project Take?">Most design and video work is finished in weeks, not months. Pick a project type to see what is included.</Head>
        <Timelines />
      </div></section>

      <section className="sec tight ov"><div className="wrap"><div className="head two" data-r><div><p className="k">Technologies</p><h2 className="h2">Tools We <em>Work With</em></h2></div><div className="rt"><Btn to="/technologies/" kind="line">View all technologies</Btn></div></div></div><TechRows /></section>

      {testimonials.length > 0 && <section className="sec tint"><div className="wrap"><Head k="Client reviews" title="What Our" em="Clients Say" /><div className="tst">{testimonials.map(q => <figure key={q.name} data-r><Quote size={30} aria-hidden="true" /><blockquote>{q.quote}</blockquote><figcaption><b>{q.name}</b>{q.role}</figcaption></figure>)}</div></div></section>}

      <section className="sec tint"><div className="wrap talk">
        <div><div data-r><p className="k">Get in touch</p><h2 className="h2">Let's Talk About <em>Your Project</em></h2><p className="ld">Tell us what you need. We'll suggest the right service, a timeline and a quote.</p>
          <div className="cts"><a href={mailto}><span className="tile"><Mail size={21} aria-hidden="true" /></span><span><small>Email</small><b>{site.email}</b></span></a><a href={tel}><span className="tile"><Phone size={21} aria-hidden="true" /></span><span><small>Phone</small><b>{site.phone}</b></span></a></div></div>
          <h2 className="h4">Common questions</h2><Faqs items={generalFaqs} /></div>
        <div data-r className="stick"><ContactForm /></div>
      </div></section>
    </>
  )
}
