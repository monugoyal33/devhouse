// ── Change your business details here. The whole site and the SEO tags read this file. ──
export const site = {
  name: 'DevHouse',
  legalName: 'DevHouse Technologies',
  url: 'https://devhouse-omega.vercel.app', // your live domain, no slash at the end
  email: 'mohan.webdev123@gmail.com',
  phone: '+91 9001124557',
  whatsapp: '919001124557',             // digits only, with country code
  // Optional: a URL that accepts a JSON POST (Formspree, your Laravel API...).
  // Empty = the contact form hands the message to WhatsApp or email.
  formEndpoint: '',
  // Add your profile links; an icon shows only when its link is filled in.
  social: { linkedin: '', instagram: '', facebook: '', twitter: '' },
}
export const tel = 'tel:' + site.phone.replace(/[^\d+]/g, '')
export const mailto = 'mailto:' + site.email
export const wa = (text = 'Hi DevHouse, I would like to discuss a project.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

// Real client reviews only. The reviews section appears on the home page
// as soon as this list has an entry: { quote, name, role }
export const testimonials = []
