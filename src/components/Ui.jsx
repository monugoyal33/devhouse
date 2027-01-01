import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Plus, Check } from 'lucide-react'
import Art from './Art.jsx'

export const Btn = ({ to, href, kind = '', icon: I, arrow = true, children, ...p }) => {
  const body = <>{I && <I size={20} aria-hidden="true" />}<span>{children}</span>{arrow && <ArrowRight size={19} className="ar" aria-hidden="true" />}</>
  const cls = `btn ${kind}`
  return to ? <Link to={to} className={cls} {...p}>{body}</Link> : href ? <a href={href} className={cls} {...p}>{body}</a> : <button className={cls} {...p}>{body}</button>
}

export const Head = ({ k, title, em, children, as: H = 'h2', side }) => (
  <div className={`head ${children ? 'two' : ''}`} data-r>
    <div><p className="k">{k}</p><H className="h2">{title} {em && <em>{em}</em>}</H></div>
    {children && <p className="ld">{children}</p>}
    {side}
  </div>
)

/* Counts up once when it comes into view. The final value is in the HTML from the start. */
export function Count({ to, suffix = '' }) {
  const ref = useRef(null)
  const [n, setN] = useState(to)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion:reduce)').matches) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = now => { const p = Math.min(1, (now - t0) / 1300); setN(Math.round(to * (1 - (1 - p) ** 3))); if (p < 1) raf = requestAnimationFrame(tick) }
      raf = requestAnimationFrame(tick)
    })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf); setN(to) }
  }, [to])
  return <span ref={ref}>{n}{suffix}</span>
}

/* Sweeping light ribbons, the signature shape of the site */
export const Ribbon = ({ kind = 'page' }) => (
  <svg className={`rib rib-${kind}`} viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">
    {kind === 'hero' && <>
      <path d="M0 150C250 330 520 350 800 300S1270 170 1440 60V400H0Z" fill="#a855f7" opacity=".28" />
      <path d="M0 220C260 370 560 380 860 330S1290 230 1440 140V400H0Z" fill="#c4b5fd" opacity=".5" />
      <path d="M0 300C300 410 620 400 900 366S1300 300 1440 240V400H0Z" fill="#F8F7FA" opacity=".96" />
      <g className="sway"><path d="M0 200C120 282 270 326 440 330 290 340 120 306 0 238Z" fill="url(#g-blade2)" /></g>
      <g className="sway b"><path d="M1030 292C1200 270 1340 214 1440 128V168C1340 240 1200 284 1030 292Z" fill="url(#g-blade)" /></g>
      <path className="run" pathLength="1" d="M0 150C250 330 520 350 800 300S1270 170 1440 60" />
      <path className="run s" pathLength="1" d="M0 220C260 370 560 380 860 330S1290 230 1440 140" />
    </>}
    {kind === 'page' && <>
      <path d="M0 250C360 410 900 380 1440 170V400H0Z" fill="#a855f7" opacity=".22" />
      <path d="M0 310C400 420 940 400 1440 250V400H0Z" fill="#F8F7FA" />
      <g className="sway"><path d="M820 338C1060 312 1290 250 1440 176V206C1280 286 1060 330 820 338Z" fill="url(#g-blade)" /></g>
      <path className="run" pathLength="1" d="M0 250C360 410 900 380 1440 170" />
    </>}
    {kind === 'card' && <>
      <path d="M0 330C260 210 480 210 760 300S1240 370 1440 170V400H0Z" fill="#7c3aed" opacity=".3" />
      <g className="sway"><path d="M0 330C190 236 370 212 560 240 370 222 190 252 0 342Z" fill="url(#g-blade)" /></g>
      <path className="run" pathLength="1" d="M0 330C260 210 480 210 760 300S1240 370 1440 170" />
      <path className="run s" pathLength="1" d="M700 400C1000 380 1260 320 1440 230" />
    </>}
    {kind === 'flow' && <>
      <path d="M0 120C240 260 420 270 720 200S1200 90 1440 230V262C1200 130 960 170 720 232S240 300 0 160Z" fill="#a855f7" opacity=".3" />
      <path d="M0 160C240 300 460 292 720 228S1200 124 1440 256" fill="none" stroke="#fff" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      <g className="sway"><path d="M0 210C230 306 470 296 700 226 480 312 230 330 0 246Z" fill="url(#g-blade)" /></g>
      <path className="run" pathLength="1" d="M0 120C240 260 420 270 720 200S1200 90 1440 230" />
    </>}
    <defs><linearGradient id="g-blade2" x1="1" x2="0"><stop stopColor="#c026d3" stopOpacity="0" /><stop offset=".4" stopColor="#c026d3" /><stop offset=".72" stopColor="#f0abfc" /><stop offset="1" stopColor="#fff" /></linearGradient></defs>
  </svg>
)

export const ServiceCard = ({ s, i = 0 }) => (
  <Link to={s.href} className="sv" data-r style={{ '--i': i }}>
    <span className="sv-p"><Art kind={s.art} /></span>
    <span className="tile"><s.icon size={25} aria-hidden="true" /></span>
    <span className="sv-b"><h3>{s.title}</h3><span className="go"><ArrowRight size={19} aria-hidden="true" /></span><span className="tx">{s.shortDesc}</span></span>
  </Link>
)

export const ProjectImage = ({ p, sizes = '(max-width: 600px) 100vw, (max-width: 1180px) 50vw, 33vw', loading = 'lazy' }) => {
  const base = p.image.replace(/\.[^.]+$/, '')
  const widths = [...new Set([480, 800, 1200, p.imageWidth].filter(width => width <= p.imageWidth))]
  return <picture>
    <source
      type="image/webp"
      srcSet={widths.map(width => `${base}-${width}.webp ${width}w`).join(', ')}
      sizes={sizes}
    />
    <img src={p.image} alt={p.title} loading={loading} decoding="async" width={p.imageWidth} height={p.imageHeight} />
  </picture>
}

export const ProjectCard = ({ p, i = 0, as: H = 'h3', sizes }) => {
  const CardLink = p.liveUrl ? 'a' : Link
  const linkProps = p.liveUrl
    ? { href: p.liveUrl, target: '_blank', rel: 'noopener noreferrer' }
    : { to: `/portfolio/${p.slug}/` }
  return (
    <CardLink {...linkProps} className="pc" style={{ '--i': i }}>
      <span className="pc-p">{p.image ? <ProjectImage p={p} sizes={sizes} /> : <Art kind={p.art} label={`${p.title} illustration`} />}</span>
      <span className="pc-b"><small>{p.category}</small><H>{p.title}</H><span className="tx">{p.shortDescription}</span><span className="go"><ArrowRight size={19} aria-hidden="true" /></span></span>
    </CardLink>
  )
}

export const Faqs = ({ items, open = -1 }) => {
  const [active, setActive] = useState(open)
  useEffect(() => setActive(open), [open, items])

  return (
    <div className="faqs">{items.map((f, i) => (
      <details
        key={f.q}
        open={i === active || undefined}
        onToggle={e => setActive(e.currentTarget.open ? i : current => current === i ? -1 : current)}
        data-r
        style={{ '--i': i }}
      >
        <summary><h3>{f.q}</h3><span><Plus size={17} aria-hidden="true" /></span></summary>
        <p>{f.a}</p>
      </details>
    ))}</div>
  )
}

export const Ticks = ({ items }) => <ul className="ticks">{items.map(x => <li key={x}><span><Check size={14} strokeWidth={3} aria-hidden="true" /></span>{x}</li>)}</ul>

export const Cta = ({ title = 'Have a Project', em = 'in Mind?', children = "Tell us about your project and let's explore how we can help bring it to life.", label = 'Get a Quote' }) => (
  <section className="sec"><div className="wrap"><div className="band" data-r>
    <Ribbon kind="card" />
    <div><p className="k">Get started</p><h2 className="h2">{title} <em>{em}</em></h2><p>{children}</p></div>
    <div className="acts"><Btn to="/contact/">{label}</Btn><Btn to="/portfolio/" kind="ghost" arrow={false}>View Our Work</Btn></div>
  </div></div></section>
)
