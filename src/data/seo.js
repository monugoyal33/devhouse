import { site } from './site.js'
import { services } from './services.js'
import { projects } from './projects.js'
import { generalFaqs } from './faqs.js'

const abs = p => site.url + p
export const clean = p => (p.endsWith('/') ? p : p + '/')

const pages = {
  '/': ['Web Design, App Design & Development Company | DevHouse', 'DevHouse Technologies designs websites and mobile apps, builds them with Laravel, PHP and Node.js, and creates promotional videos. Get a quote within 24 hours.'],
  '/about/': ['About DevHouse Technologies | Design & Development Team', 'Meet DevHouse Technologies: one team for website design, mobile app UI/UX, web development and promotional videos, for startups and established companies.'],
  '/services/': ['Our Services: Web, App, Development & Video | DevHouse', 'Four services from one team: website UI/UX design, mobile app UI/UX design, web and backend development, and promotional video creation. See what is included.'],
  '/industries/': ['Industries We Serve | Web & App Solutions | DevHouse', 'Web design, app design, development and video for e-commerce, healthcare, education, real estate, travel and business services companies.'],
  '/technologies/': ['Technologies We Use: Figma, React, Laravel, Node.js | DevHouse', 'The tools DevHouse works with every day: Figma, React.js, Tailwind CSS, PHP, Laravel, Node.js, MySQL, MongoDB, Shopify, WordPress and Adobe Creative Cloud.'],
  '/portfolio/': ['Portfolio: Website, App, Development & Video Projects | DevHouse', 'Browse DevHouse projects: e-commerce and corporate website designs, mobile app UI, Laravel and Node.js development, and promotional videos.'],
  '/our-process/': ['Our Process: 7 Steps From Brief to Launch | DevHouse', 'How DevHouse runs a project: discussion, requirements, planning, design, development, testing and delivery, with a client review at every key stage.'],
  '/contact/': ['Contact DevHouse | Get a Project Quote in 24 Hours', 'Tell DevHouse about your website, app, development or video project. Send the form, WhatsApp or email us and get a reply within 24 hours.'],
  '/privacy-policy/': ['Privacy Policy | DevHouse Technologies', 'How DevHouse Technologies collects, uses and protects the personal information you share with us.'],
  '/terms-and-conditions/': ['Terms & Conditions | DevHouse Technologies', 'The terms that apply to DevHouse Technologies projects: scope, payment, revisions, intellectual property and liability.'],
}
const crumbNames = { about: 'About Us', services: 'Services', industries: 'Industries', technologies: 'Technologies', portfolio: 'Portfolio', 'our-process': 'Our Process', contact: 'Contact', 'privacy-policy': 'Privacy Policy', 'terms-and-conditions': 'Terms & Conditions' }

export const routes = [...Object.keys(pages), ...services.map(s => s.href), ...projects.map(p => `/portfolio/${p.slug}/`)]

const faqLd = faqs => ({ '@type': 'FAQPage', mainEntity: faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })

export function getSeo(pathname) {
  const path = clean(pathname)
  const service = services.find(s => s.href === path)
  const project = projects.find(p => `/portfolio/${p.slug}/` === path)
  let title, description
  const graph = []
  if (service) { title = `${service.seoTitle} | DevHouse`; description = service.seoDesc }
  else if (project) { title = `${project.title} | ${project.category} | DevHouse`; description = project.shortDescription.length > 158 ? project.shortDescription.slice(0, 155).replace(/\s+\S*$/, '') + '…' : project.shortDescription }
  else if (pages[path]) [title, description] = pages[path]
  else return { title: 'Page Not Found | DevHouse', description: 'This page does not exist or may have been moved.', noindex: true, canonical: null, image: abs('/og-image.jpg'), jsonLd: null }

  const org = { '@id': abs('/#organization') }
  if (path === '/' || path === '/about/' || path === '/contact/') graph.push({
    '@type': 'Organization', ...org, name: site.legalName, alternateName: site.name, url: abs('/'), logo: abs('/apple-touch-icon.png'), email: site.email, telephone: site.phone,
    contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: site.email, telephone: site.phone },
    ...(Object.values(site.social).some(Boolean) && { sameAs: Object.values(site.social).filter(Boolean) }),
  })
  if (path === '/') graph.push({ '@type': 'WebSite', name: site.name, url: abs('/'), publisher: org }, faqLd(generalFaqs))
  if (service) graph.push({ '@type': 'Service', name: service.title, serviceType: service.title, description: service.description, url: abs(path), provider: { '@type': 'Organization', ...org, name: site.legalName, url: abs('/') } }, faqLd(service.faqs))
  if (project) graph.push({ '@type': 'CreativeWork', name: project.title, description: project.projectOverview, genre: project.category, url: abs(path), creator: { '@type': 'Organization', ...org, name: site.legalName } })
  if (path !== '/') {
    const parts = path.split('/').filter(Boolean)
    graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ name: 'Home', p: '/' }, ...parts.map((x, i) => ({ name: i ? (service || project).title : crumbNames[x], p: '/' + parts.slice(0, i + 1).join('/') + '/' }))].map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.name, item: abs(b.p) })) })
  }
  return { title, description, canonical: abs(path), image: abs('/og-image.jpg'), jsonLd: { '@context': 'https://schema.org', '@graph': graph } }
}
