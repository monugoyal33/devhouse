import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Clock, Code2, Database, Eye, ExternalLink, Figma, Film, Heart, Layout as LayoutIcon, Mail, Phone, Server, Shield, ShoppingCart, Target, Users, Zap } from 'lucide-react'
import Art, { Part } from '../components/Art.jsx'
import { Btn, Cta, Faqs, Head, ProjectCard, ProjectImage, Ribbon, ServiceCard, Ticks } from '../components/Ui.jsx'
import { Timelines, Workspace } from '../components/Blocks.jsx'
import ContactForm from '../components/ContactForm.jsx'
import { services } from '../data/services.js'
import { projects } from '../data/projects.js'
import { industries } from '../data/industries.js'
import { technologies } from '../data/technologies.js'
import { steps } from '../data/process.js'
import { generalFaqs } from '../data/faqs.js'
import { site, tel, mailto } from '../data/site.js'

const Hero = ({ k, title, em, children, crumbs, art, acts }) => (
  <section className={`pg dk ${art ? 'has' : ''}`}><Ribbon /><div className="wrap">
    <div className="pg-c">
      <nav className="cr" aria-label="Breadcrumb"><Link to="/">Home</Link>{crumbs.map(([n, h]) => <span key={n}><ChevronRight size={14} aria-hidden="true" />{h ? <Link to={h}>{n}</Link> : <span aria-current="page">{n}</span>}</span>)}</nav>
      <p className="k">{k}</p><h1>{title} {em && <em>{em}</em>}</h1><p className="ld">{children}</p>{acts && <div className="acts">{acts}</div>}
    </div>
    {art && <div className={`pg-a ${art[0].startsWith('app') ? 'ph' : ''}`} aria-hidden="true">{art.map(a => <Part key={a} kind={a} />)}</div>}
  </div></section>
)

export function About() {
  return <>
    <Hero k="About DevHouse" title="A Professional IT Company" em="Built on Craft" crumbs={[['About Us']]} art={['web-saas', 'app-food']}>We help businesses build strong digital presences through design, development, and video production.</Hero>
    <section className="sec"><div className="wrap half">
      <div data-r><p className="k">Who we are</p><h2 className="h2">A Team Focused on <em>Meaningful Work</em></h2>
        <p className="ld">DevHouse Technologies specializes in website and mobile app UI/UX design, web and backend development, and promotional video creation.</p>
        <p>We work with businesses from early-stage startups to established companies. Every project receives the same level of attention, regardless of size.</p>
        <p>Because designers, developers and video editors work side by side, your website, app and promo video share one look, one plan and one point of contact.</p>
        <Btn to="/our-process/" kind="line">How we work</Btn></div>
      <div className="mv" data-r>
        <div><span className="tile"><Target size={24} aria-hidden="true" /></span><h3>Our Mission</h3><p><b>To help businesses grow through purposeful design and reliable technology.</b> Making professional IT services accessible and dependable for businesses competing in a digital-first world.</p></div>
        <div className="dk"><span className="tile"><Eye size={24} aria-hidden="true" /></span><h3>Our Vision</h3><p><b>To be a trusted digital partner for businesses that value quality and long-term results.</b> Every client should feel confident their digital products are in good hands.</p></div>
      </div>
    </div></section>
    <section className="sec tint"><div className="wrap"><Head k="What we do" title="Four Services," em="One Team" /><div className="svs">{services.map((s, i) => <ServiceCard key={s.id} s={s} i={i} />)}</div></div></section>
    <section className="sec"><div className="wrap"><Head k="Core values" title="What We" em="Stand For" />
      <ul className="vals">{[[Shield, 'Quality First', 'Every deliverable held to the highest standard.'], [Users, 'Client Partnership', 'We work alongside you, not just for you.'], [Zap, 'Efficiency', 'We respect your time and budget on every project.'], [Clock, 'Reliable Delivery', 'Realistic timelines, set upfront.'], [Heart, 'Care for Craft', 'Deep care for quality in design, code, and communication.'], [Target, 'Goal Oriented', 'Every decision guided by your business goals.']].map(([I, a, b], i) => <li key={a} data-r style={{ '--i': i }}><span className="tile"><I size={22} aria-hidden="true" /></span><h3>{a}</h3><p>{b}</p></li>)}</ul>
    </div></section>
    <Cta title="Let's Work" em="Together" label="Start a Conversation">Have a project in mind? We'd love to hear about it.</Cta>
  </>
}

export function Services() {
  return <>
    <Hero k="Services" title="Design, Development & Video" em="Under One Roof" crumbs={[['Services']]} art={['web-shop', 'app-shop']} acts={<Btn to="/contact/">Get a Quote</Btn>}>Choose one service, or hand us the whole project. Each one follows a clear process with files you own at the end.</Hero>
    <section className="sec"><div className="wrap">{services.map((s, i) => (
      <article className="srow" key={s.id} data-r>
        <Link to={s.href} className="srow-p" tabIndex={-1} aria-hidden="true"><Art kind={s.art} /></Link>
        <div><span className="tile big"><s.icon size={28} aria-hidden="true" /></span><h2>{s.title}</h2><p>{s.description}</p><Ticks items={s.capabilities.slice(0, 6)} /><div className="acts"><Btn to={s.href}>See {s.short.toLowerCase()} service</Btn><span className="wk"><Clock size={18} aria-hidden="true" />Typically {s.timeline}</span></div></div>
      </article>))}</div></section>
    <section className="sec tint"><div className="wrap"><Workspace /></div></section>
    <Cta />
  </>
}

export function ServiceDetail() {
  const { slug } = useParams()
  const s = services.find(x => x.slug === slug)
  if (!s) return <NotFound />
  const rel = projects.filter(p => p.categorySlug === s.id)
  const art = { 'website-ui-ux-design': ['web-shop', 'app-shop'], 'mobile-app-ui-ux-design': ['app-food', 'app-health', 'app-shop'], 'web-backend-development': ['dash-admin', 'term-api'], 'promotional-video-creation': ['vid-promo', 'vid-explainer'] }[slug]
  return <>
    <Hero k="Service" title={s.title} crumbs={[['Services', '/services/'], [s.title]]} art={art} acts={<><Btn to="/contact/">Get a Quote</Btn><span className="wk"><Clock size={18} aria-hidden="true" />Typically {s.timeline}</span></>}>{s.description}</Hero>
    <section className="sec"><div className="wrap half top">
      <div data-r><p className="k">Capabilities</p><h2 className="h2">What We <em>Offer</em></h2><Ticks items={s.capabilities} /></div>
      <div className="got dk" data-r><Ribbon kind="card" /><h2>What you receive</h2><Ticks items={s.deliverables} /><h3>Tools we use</h3><div className="chips">{s.tools.map(t => <span key={t}>{t}</span>)}</div></div>
    </div></section>
    <section className="sec flow"><Ribbon kind="flow" /><div className="wrap"><Head k="Our process" title="How We" em="Deliver" /><ol className="steps five">{s.process.map((p, i) => <li key={p.step} data-r style={{ '--i': i }}><i aria-hidden="true">{i + 1}</i><h3>{p.title}</h3><p>{p.desc}</p></li>)}</ol></div></section>
    {rel.length > 0 && <section className="sec"><div className="wrap"><Head k="Related work" title={`${s.short} Projects`} em="We've Delivered" /><div className="pcs">{rel.map((p, i) => <div key={p.id} data-r style={{ '--i': i }}><ProjectCard p={p} /></div>)}</div></div></section>}
    <section className="sec tint"><div className="wrap half top"><div data-r><p className="k">FAQ</p><h2 className="h2">{s.short} Service <em>Questions</em></h2><p className="ld">Can't find what you're looking for? <Link to="/contact/" className="in">Contact us</Link> directly.</p></div><Faqs items={s.faqs} open={0} /></div></section>
    <section className="sec"><div className="wrap"><Head k="Other services" title="Often Combined" em="With" /><div className="svs three">{services.filter(x => x !== s).map((x, i) => <ServiceCard key={x.id} s={x} i={i} />)}</div></div></section>
    <Cta />
  </>
}

export function Industries() {
  return <>
    <Hero k="Industries" title="Industries" em="We Serve" crumbs={[['Industries']]} art={['web-estate', 'app-travel']}>The same four services, planned around how your customers search, compare and buy.</Hero>
    <section className="sec"><div className="wrap">
      <nav className="tabs" aria-label="Industries">{industries.map(d => <Link key={d.id} to={`#${d.id}`}><d.icon size={30} strokeWidth={1.7} aria-hidden="true" />{d.name}</Link>)}</nav>
      {industries.map(d => <article className="srow" id={d.id} key={d.id} data-r><div className="srow-p"><Art kind={d.art} /></div><div><span className="tile big"><d.icon size={28} aria-hidden="true" /></span><h2>{d.name}</h2><p>{d.desc}</p><Ticks items={d.build} /><Btn to="/contact/">Discuss your project</Btn></div></article>)}
    </div></section>
    <Cta title="Don't See" em="Your Industry?">Our process works for any business with something to explain, sell or manage online.</Cta>
  </>
}

const catIcon = { 'Design Tools': Figma, Frontend: LayoutIcon, Backend: Server, Database, 'CMS & E-Commerce': ShoppingCart, 'Video & Motion': Film }
const catLine = { 'Design Tools': 'Where every website and app starts.', Frontend: 'What your visitors see and touch.', Backend: 'The logic behind your forms, accounts and payments.', Database: 'Where your data is stored.', 'CMS & E-Commerce': 'So your team can edit content and sell.', 'Video & Motion': 'For editing, animation and artwork.' }
export function Technologies() {
  return <>
    <Hero k="Technologies" title="Tools & Technologies" em="We Work With" crumbs={[['Technologies']]} art={['term-api', 'dash-admin']}>A focused set of tools we actively use across design, development, and video production.</Hero>
    <section className="sec"><div className="wrap tks">{technologies.map((g, i) => { const I = catIcon[g.category] || Code2; return <section key={g.category} data-r style={{ '--i': i % 2 }}><header><span className="tile"><I size={23} aria-hidden="true" /></span><div><h2>{g.category}</h2><p>{catLine[g.category]}</p></div></header><ul>{g.items.map(t => <li key={t.name}><b>{t.name}</b><small>{t.desc}</small></li>)}</ul></section> })}</div></section>
    <Cta>We'll recommend the right technologies for your specific requirements.</Cta>
  </>
}

export function Portfolio() {
  const [a, setA] = useState('')
  const list = a ? projects.filter(p => p.categorySlug === a) : projects
  return <>
    <Hero k="Portfolio" title="Projects We've" em="Delivered" crumbs={[['Portfolio']]} art={['web-corporate', 'app-food']}>Our work across website design, mobile app design, development, and video creation.</Hero>
    <section className="sec"><div className="wrap">
      <div className="fil" role="group" aria-label="Filter projects">{[['', 'All'], ...services.filter(s => s.id !== 'web-backend-development').map(s => [s.id, s.short])].map(([v, n]) => <button key={v} aria-pressed={a === v} onClick={() => setA(v)}>{n}<small>{v ? projects.filter(p => p.categorySlug === v).length : projects.length}</small></button>)}</div>
      <div className="pcs" key={a}>{list.map((p, i) => <div key={p.id} className="popin" style={{ '--i': i }}><ProjectCard p={p} as="h2" /></div>)}</div>
    </div></section>
    <Cta>Let's discuss your requirements and explore how we can help.</Cta>
  </>
}

export function ProjectDetails() {
  const { slug } = useParams()
  const p = projects.find(x => x.slug === slug)
  if (!p) return <NotFound />
  const s = services.find(x => x.id === p.categorySlug)
  const rel = projects.filter(x => x.categorySlug === p.categorySlug && x !== p)
  return <>
    <Hero k={p.category} title={p.title} crumbs={[['Portfolio', '/portfolio/'], [p.title]]}>{p.shortDescription}</Hero>
    <section className="sec pd"><div className="wrap">
      <div className="pd-p" data-r>{p.image ? <ProjectImage p={p} sizes="(max-width: 900px) 100vw, 80vw" /> : <Art kind={p.art} label={`${p.title} illustration`} />}</div>
      <div className="pd-g">
        <div><div data-r><h2>Project Overview</h2><p className="ld">{p.projectOverview}</p></div>
          <div data-r><h2>Project Objectives</h2><ol>{p.objectives.map(o => <li key={o}>{o}</li>)}</ol></div>
          <div data-r><h2>Work Delivered</h2><Ticks items={p.deliverables} /></div></div>
        <aside><div className="got dk"><Ribbon kind="card" /><h3>Service</h3><p><Link to={s.href}>{s.title}</Link></p><h3>Tools used</h3><div className="chips">{p.tools.map(t => <span key={t}>{t}</span>)}</div>{p.liveUrl && <p><a href={p.liveUrl} target="_blank" rel="noopener noreferrer">View live <ExternalLink size={15} aria-hidden="true" /></a></p>}<h3>Want something similar?</h3><Btn to="/contact/">Get a Quote</Btn></div></aside>
      </div>
    </div></section>
    {rel.length > 0 && <section className="sec tint"><div className="wrap"><Head k="More work" title="Related" em="Projects" /><div className="pcs two">{rel.map((x, i) => <div key={x.id} data-r style={{ '--i': i }}><ProjectCard p={x} /></div>)}</div></div></section>}
    <Cta title="Like What" em="You See?" label="Start a Project">Let's talk about how we can build something great for your business.</Cta>
  </>
}

export function OurProcess() {
  const ref = useRef(null)
  useEffect(() => {
    const f = () => { const b = ref.current.getBoundingClientRect(); ref.current.style.setProperty('--p', Math.max(0, Math.min(1, (innerHeight * .6 - b.top) / b.height))) }
    f(); addEventListener('scroll', f, { passive: true }); return () => removeEventListener('scroll', f)
  }, [])
  return <>
    <Hero k="Our process" title="How We Manage" em="Every Project" crumbs={[['Our Process']]} art={['vid-explainer', 'app-track']}>A clear, structured process that keeps projects organised and clients informed at every stage.</Hero>
    <section className="sec"><div className="wrap"><ol className="pline" ref={ref}>{steps.map((s, i) => <li key={s.title} data-r><span className="dot"><s.icon size={25} aria-hidden="true" /></span><div><small>Step {i + 1}</small><h2>{s.title}</h2><p>{s.desc}</p><Ticks items={s.details} /></div></li>)}</ol></div></section>
    <section className="sec tint"><div className="wrap"><Head k="Typical timelines" title="How Long Will" em="Your Project Take?" /><Timelines /></div></section>
    <Cta title="Ready to" em="Start?" label="Start a Project">Reach out and let's begin. We'll guide you through every step.</Cta>
  </>
}

export function Contact() {
  return <>
    <Hero k="Contact" title="Let's Talk About" em="Your Project" crumbs={[['Contact']]}>Fill in the form and we'll get back to you within 24 hours.</Hero>
    <section className="sec"><div className="wrap talk">
      <div><div className="cts" data-r><a href={mailto}><span className="tile"><Mail size={21} aria-hidden="true" /></span><span><small>Email</small><b>{site.email}</b></span></a><a href={tel}><span className="tile"><Phone size={21} aria-hidden="true" /></span><span><small>Phone</small><b>{site.phone}</b></span></a><div><span className="tile"><Clock size={21} aria-hidden="true" /></span><span><small>Response time</small><b>Within 24 hours</b></span></div></div>
        <h2 className="h4">What happens next</h2><ol className="nxt"><li><b>We read your brief</b> and reply within 24 hours.</li><li><b>We talk it through</b> on a short discovery call.</li><li><b>You get a proposal</b> with scope, timeline and price.</li></ol></div>
      <div data-r><ContactForm /></div>
    </div></section>
    <section className="sec tint"><div className="wrap half top"><div data-r><p className="k">FAQ</p><h2 className="h2">Frequently Asked <em>Questions</em></h2></div><Faqs items={generalFaqs} open={0} /></div></section>
  </>
}

const Legal = ({ k, title, em, name, lead, items }) => <>
  <Hero k={k} title={title} em={em} crumbs={[[name]]}>{lead}</Hero>
  <section className="sec"><div className="wrap legal"><p>Last updated: January 2025</p>{items.map(s => <section key={s.title}><h2>{s.title}</h2><p>{s.content}</p></section>)}</div></section>
</>

const privacyText = [
  { title: 'Information We Collect', content: 'We collect information you provide directly to us when you fill out our contact form. This includes your name, email address, phone number, and any project details you share. We do not collect any information automatically beyond standard server logs.' },
  { title: 'How We Use Your Information', content: 'The information you provide is used solely to respond to your inquiry and to discuss potential project work. We do not use your information for marketing purposes without your explicit consent.' },
  { title: 'Information Sharing', content: 'We do not sell, trade, or share your personal information with third parties. Your information is kept strictly confidential and is only accessible to members of the DevHouse team who need it to respond to your inquiry.' },
  { title: 'Data Security', content: 'We take reasonable precautions to protect your personal information. However, no method of transmission over the internet is 100% secure. We cannot guarantee absolute security of your data.' },
  { title: 'Contact', content: 'If you have any questions about this privacy policy or how we handle your information, please contact us at mohan.webdev123@gmail.com.' },
]
export const Privacy = () => <Legal k="Legal" title="Privacy" em="Policy" name="Privacy Policy" lead="How we collect, use, and protect your personal information." items={privacyText} />

const termsText = [
  { title: 'Services', content: 'DevHouse Technologies provides website UI/UX design, mobile app UI/UX design, web and backend development, and promotional video creation services. All services are delivered as described in the agreed project scope.' },
  { title: 'Project Agreements', content: 'All projects begin with a clear agreement on scope, timeline, deliverables, and payment terms. Changes to the agreed scope may affect the project timeline and cost, and will be discussed and agreed upon before implementation.' },
  { title: 'Intellectual Property', content: 'Upon full payment, the client receives full ownership of the final deliverables. DevHouse retains the right to showcase completed work in our portfolio unless otherwise agreed in writing.' },
  { title: 'Payment', content: 'Payment terms are agreed upon at the start of each project. DevHouse reserves the right to pause or discontinue work on a project if agreed payment milestones are not met.' },
  { title: 'Revisions', content: 'Each project includes a defined number of revision rounds as agreed in the project scope. Additional revisions beyond the agreed scope may be billed at an additional cost.' },
  { title: 'Limitation of Liability', content: 'DevHouse Technologies is not liable for any indirect, incidental, or consequential damages arising from the use of our services or deliverables. Our total liability is limited to the amount paid for the specific project.' },
  { title: 'Contact', content: 'For questions about these terms, contact us at mohan.webdev123@gmail.com.' },
]
export const Terms = () => <Legal k="Legal" title="Terms &amp;" em="Conditions" name="Terms &amp; Conditions" lead="Please read these terms carefully before engaging our services." items={termsText} />

export function NotFound() {
  return <Hero k="Error 404" title="Page" em="Not Found" crumbs={[['404']]} acts={<><Btn to="/">Back to Home</Btn><Btn to="/contact/" kind="ghost" arrow={false}>Contact Us</Btn></>}>The page you're looking for doesn't exist or may have been moved.</Hero>
}
