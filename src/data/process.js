import { MessageSquare, FileText, Map, Palette, Code2, CheckCircle2, Package } from 'lucide-react'

export const steps = [
  { icon: MessageSquare, title: 'Initial Discussion', short: 'Discussion', line: 'Understanding your goals and project scope.',
    desc: 'A focused conversation to understand your business, goals, and project requirements.',
    details: ['Understanding your business context', 'Identifying your target audience', 'Discussing project goals', 'Answering initial questions'] },
  { icon: FileText, title: 'Requirement Gathering', short: 'Requirements', line: 'Scope, features and deliverables written down.',
    desc: 'We document all requirements in detail: scope, features, deliverables, and expected outcomes.',
    details: ['Detailed requirements document', 'Feature and deliverable list', 'Agreed scope of work', 'Project boundaries defined'] },
  { icon: Map, title: 'Planning & Strategy', short: 'Planning', line: 'Clear plan with milestones and deliverables.',
    desc: 'A clear project plan with milestones, timelines, and a defined review process.',
    details: ['Project timeline with milestones', 'Resource allocation plan', 'Communication schedule', 'Review checkpoints'] },
  { icon: Palette, title: 'Design Phase', short: 'Design', line: 'Wireframes and high-fidelity designs.',
    desc: 'Wireframes, visual design, and prototypes, with client feedback at each step.',
    details: ['Wireframes and layout planning', 'Visual design in Figma', 'Interactive prototypes', 'Client review rounds'] },
  { icon: Code2, title: 'Development / Production', short: 'Development', line: 'Clean, structured development or video production.',
    desc: 'Development and video production executed to plan, with regular progress updates.',
    details: ['Structured development sprints', 'Regular progress updates', 'Client demos at milestones', 'Version control'] },
  { icon: CheckCircle2, title: 'Testing & Review', short: 'Testing', line: 'Thorough testing before delivery.',
    desc: 'Thorough testing and a client review round before final delivery.',
    details: ['Functional and cross-browser testing', 'Mobile responsiveness check', 'Client review round', 'Revisions and fixes'] },
  { icon: Package, title: 'Final Delivery', short: 'Delivery', line: 'Final handover with support.',
    desc: 'Final deliverables handed over in the agreed format, with post-launch support.',
    details: ['Organised file delivery', 'Handover documentation', 'Post-launch support window', 'Guidance on next steps'] },
]

// Typical ranges, in weeks. Same figures as the FAQs.
export const timelines = [
  { name: 'Landing page design', from: 0, to: 1, label: '1 week', href: '/services/website-ui-ux-design/' },
  { name: 'Website design', from: 1, to: 3, label: '1–3 weeks', href: '/services/website-ui-ux-design/' },
  { name: 'Promotional video', from: 1, to: 3, label: '1–3 weeks', href: '/services/promotional-video-creation/' },
  { name: 'Mobile app design', from: 2, to: 6, label: '2–6 weeks', href: '/services/mobile-app-ui-ux-design/' },
  { name: 'Full web application', from: 4, to: 8, label: '4–8 weeks', href: '/services/web-backend-development/' },
]
