import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import * as P from './pages/Pages.jsx'
import { getSeo } from './data/seo.js'

/* Keeps the title and SEO tags right while people move between pages.
   The first load already has them in the HTML (see scripts/prerender.mjs). */
function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const s = getSeo(pathname)
    document.title = s.title
    const set = (sel, tag, attrs) => { let e = document.head.querySelector(sel); if (!e) { e = document.createElement(tag); document.head.append(e) } Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v)); return e }
    set('meta[name="description"]', 'meta', { name: 'description', content: s.description })
    set('meta[name="robots"]', 'meta', { name: 'robots', content: s.noindex ? 'noindex' : 'index, follow, max-image-preview:large' })
    if (s.canonical) set('link[rel="canonical"]', 'link', { rel: 'canonical', href: s.canonical }); else document.head.querySelector('link[rel="canonical"]')?.remove()
    for (const [p, v] of [['og:title', s.title], ['og:description', s.description], ['og:url', s.canonical || '']]) set(`meta[property="${p}"]`, 'meta', { property: p, content: v })
    set('#ld', 'script', { id: 'ld', type: 'application/ld+json' }).textContent = s.jsonLd ? JSON.stringify(s.jsonLd) : ''
  }, [pathname])
  return null
}
function Scroll() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1))
    if (el) el.scrollIntoView(); else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <Seo />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<P.About />} />
          <Route path="/services" element={<P.Services />} />
          <Route path="/services/:slug" element={<P.ServiceDetail />} />
          <Route path="/industries" element={<P.Industries />} />
          <Route path="/technologies" element={<P.Technologies />} />
          <Route path="/portfolio" element={<P.Portfolio />} />
          <Route path="/portfolio/:slug" element={<P.ProjectDetails />} />
          <Route path="/our-process" element={<P.OurProcess />} />
          <Route path="/contact" element={<P.Contact />} />
          <Route path="/privacy-policy" element={<P.Privacy />} />
          <Route path="/terms-and-conditions" element={<P.Terms />} />
          <Route path="*" element={<P.NotFound />} />
        </Routes>
      </Layout>
      <Scroll />
    </>
  )
}
