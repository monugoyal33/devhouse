import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Clock, FileText, Figma, GitBranch, MessageSquare, Pause, Play } from 'lucide-react'
import { industries } from '../data/industries.js'
import { timelines } from '../data/process.js'
import { technologies } from '../data/technologies.js'
import Art from './Art.jsx'
import { Btn, Head, ProjectCard } from './Ui.jsx'

/* Tabs that move the picture cards. Swiping the cards moves the tabs. */
export function IndustryRail() {
  const rail = useRef(null)
  const [at, setAt] = useState(0)
  const lock = useRef(0)
  const go = i => {
    const n = Math.max(0, Math.min(industries.length - 1, i)), el = rail.current
    setAt(n); lock.current = Date.now() + 700
    el.scrollTo({ left: el.children[n].offsetLeft - el.children[0].offsetLeft, behavior: 'smooth' })
  }
  const onScroll = () => {
    if (Date.now() < lock.current) return
    const el = rail.current, step = el.children[1].offsetLeft - el.children[0].offsetLeft
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
    setAt(end && el.scrollLeft > 4 ? industries.length - 1 : Math.round(el.scrollLeft / step))
  }
  return (
    <>
      <div className="tabs" role="group" aria-label="Choose an industry" data-r>{industries.map((d, i) => <button key={d.id} aria-pressed={i === at} onClick={() => go(i)}><d.icon size={30} strokeWidth={1.7} aria-hidden="true" />{d.name}</button>)}</div>
      <div className="railw" data-r>
        <button className="arw p" aria-label="Previous industry" disabled={at === 0} onClick={() => go(at - 1)}><ArrowLeft size={22} /></button>
        <div className="rail" ref={rail} onScroll={onScroll}>{industries.map((d, i) => (
          <Link key={d.id} to={`/industries/#${d.id}`} className={`fo ${i === at ? 'on' : ''}`}><Art kind={d.art} /><span className="fo-b"><h3>{d.name}</h3><span className="tx">{d.line}</span><span className="go"><ArrowRight size={19} aria-hidden="true" /></span></span></Link>
        ))}</div>
        <button className="arw n" aria-label="Next industry" disabled={at === industries.length - 1} onClick={() => go(at + 1)}><ArrowRight size={22} /></button>
      </div>
    </>
  )
}

export function ProjectCarousel({ projects }) {
  const rail = useRef(null)
  const active = useRef(0)
  const reset = useRef(null)
  const [paused, setPaused] = useState(false)
  const [interactionPaused, setInteractionPaused] = useState(false)
  const stopped = paused || interactionPaused
  const resetTo = index => {
    const el = rail.current
    if (!el || !el.children[index]) return
    el.style.scrollBehavior = 'auto'
    el.scrollLeft = el.children[index].offsetLeft - el.children[0].offsetLeft
    el.style.scrollBehavior = ''
    active.current = index
  }
  const go = direction => {
    const el = rail.current
    if (!el) return
    const next = Math.max(0, Math.min(projects.length + 1, active.current + direction))
    const slide = el.children[next]
    if (!slide) return
    el.scrollTo({ left: slide.offsetLeft - el.children[0].offsetLeft, behavior: 'smooth' })
    active.current = next
    if (next === 0 || next === projects.length + 1) {
      clearTimeout(reset.current)
      reset.current = setTimeout(() => resetTo(next === 0 ? projects.length : 1), 600)
    }
  }
  useEffect(() => {
    const el = rail.current
    if (!el || projects.length < 2) return
    resetTo(1)
  }, [projects.length])
  useEffect(() => {
    if (stopped || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const interval = setInterval(() => go(1), 3500)
    return () => clearInterval(interval)
  }, [stopped, projects.length])
  useEffect(() => () => clearTimeout(reset.current), [])
  const updateActive = e => {
    const el = e.currentTarget
    let nearest = 0
    let distance = Infinity
    Array.from(el.children).forEach((slide, i) => {
      const offset = slide.getBoundingClientRect().left - el.getBoundingClientRect().left
      const delta = Math.abs(offset)
      if (delta < distance) {
        nearest = i
        distance = delta
      }
    })
    active.current = nearest
    if (nearest === 0 || nearest === projects.length + 1) {
      clearTimeout(reset.current)
      reset.current = setTimeout(() => {
        resetTo(nearest === 0 ? projects.length : 1)
      }, 600)
    }
  }
  const slides = [projects[projects.length - 1], ...projects, ...projects.slice(0, 4)]
  return (
    <div className="project-carousel" role="region" aria-roledescription="carousel" aria-label="Featured projects" onMouseEnter={() => setInteractionPaused(true)} onMouseLeave={() => setInteractionPaused(false)} onFocusCapture={() => setInteractionPaused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInteractionPaused(false) }}>
      <button type="button" className="carousel-toggle" aria-pressed={paused} aria-label={paused ? 'Resume carousel' : 'Pause carousel'} onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
        {paused ? 'Resume carousel' : 'Pause carousel'}
      </button>
      <button type="button" className="arw p" aria-label="Previous project" onClick={() => go(-1)}><ArrowLeft size={22} aria-hidden="true" /></button>
      <div className="project-track" ref={rail} onScroll={updateActive}>
        {slides.map((p, i) => {
          const clone = i === 0 || i > projects.length
          return <div key={`${p.id}-${i}`} className="project-slide" role="group" aria-roledescription="slide" aria-label={`${((i - 1 + projects.length) % projects.length) + 1} of ${projects.length}: ${p.title}`} aria-hidden={clone || undefined} inert={clone ? '' : undefined} data-r={i > 0 && i <= projects.length ? '' : undefined} style={{ '--i': (i - 1 + projects.length) % projects.length }}><ProjectCard p={p} sizes="(max-width: 600px) 100vw, (max-width: 1180px) 50vw, 25vw" /></div>
        })}
      </div>
      <button type="button" className="arw n" aria-label="Next project" onClick={() => go(1)}><ArrowRight size={22} aria-hidden="true" /></button>
    </div>
  )
}

/* Example project board */
export function Workspace() {
  const li = [['Discovery call', 1], ['Requirements signed off', 1], ['Wireframes approved', 1], ['UI design, review round 2', 0], ['Development', 0]]
  return (
    <div className="ptl" data-r>
      <div>
        <p className="k">Working together</p><h2 className="h2">See Your Project <em>at Every Step</em></h2>
        <p className="ld">You are never left guessing. Every milestone comes with something you can open, review and comment on.</p>
        <ul className="pf">
          {[[MessageSquare, 'Regular updates', 'Email and scheduled calls at each milestone.'], [Figma, 'Clickable prototypes', 'Try the design before we build it.'], [GitBranch, 'Review rounds', 'Your feedback is planned into the timeline.'], [FileText, 'Clean handover', 'Organised files and documentation.']].map(([I, a, b]) => <li key={a}><span className="tile"><I size={20} aria-hidden="true" /></span><span><b>{a}</b><small>{b}</small></span></li>)}
        </ul>
        <Btn to="/our-process/">See our process</Btn>
      </div>
      <div className="pmw"><div className="pm">
        <div className="pm-b"><i /><i /><i /><span>Project board</span></div>
        <div className="pm-i">
          <div className="pm-p"><span><b>Website redesign</b><small>3 of 5 milestones complete</small></span><em>60%</em></div>
          <div className="bar"><i /></div>
          <ul>{li.map(([n, ok], i) => <li key={n} className={ok ? 'ok' : ''} style={{ '--i': i }}><span>{ok ? <Check size={13} strokeWidth={3.4} /> : <Clock size={13} strokeWidth={3} />}</span>{n}<em>{ok ? 'Done' : i === 3 ? 'In review' : 'Next'}</em></li>)}</ul>
          <div className="pm-r"><span className="tile"><Play size={18} /></span><span><b>Home page prototype</b><small>Ready for your comments</small></span></div>
          <p className="pm-n">Example screen</p>
        </div>
      </div><div className="pop"><span className="tile"><MessageSquare size={18} /></span><span>New comment<b>“Love the new header.”</b></span></div></div>
    </div>
  )
}

export const Timelines = () => (
  <div className="gantt" data-r>
    <div className="gt ax" aria-hidden="true"><span /><div>{[1, 2, 3, 4, 5, 6, 7, 8].map(n => <i key={n}>{n === 1 && <span>Week </span>}{n}</i>)}</div></div>
    {timelines.map((t, i) => <Link to={t.href} className="gt" key={t.name}><span>{t.name}</span><div><b style={{ width: `${t.to / 8 * 100}%`, '--m': `${(t.from || t.to) / t.to * 100}%`, '--i': i }}><em>{t.label}</em></b></div></Link>)}
    <p>The darker part is the shortest usual time, the full bar is the longest. Your exact timeline comes with the proposal, and depends on pages, screens and features.</p>
  </div>
)

const all = technologies.flatMap(g => g.items)
export const TechRows = () => (
  <div className="mq" data-r>{[all.slice(0, 11), all.slice(11)].map((row, i) => (
    <div className={`mq-r ${i ? 'rev' : ''}`} key={i}>{[0, 1].map(k => <ul key={k} aria-hidden={k ? true : undefined}>{row.map(t => <li key={t.name}><b>{t.name}</b><small>{t.desc}</small></li>)}</ul>)}</div>
  ))}</div>
)
export { Head }
