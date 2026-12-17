// Central site settings. Edit these values to update the whole site.

// Change this to your custom domain once DNS is set up (e.g. 'https://nestorek.com'),
// and put the bare domain in public/CNAME.
export const SITE_URL = 'https://nestorsalinas88.github.io';

export const site = {
  name: 'Nestor Salinas',
  title: 'Nestor Salinas — Product Leader & Technical Consultant',
  headline: 'Product leader & technical consultant',
  tagline:
    'I build SaaS products that make subscription billing and revenue simple, work hands-on with the latest AI models and agents, and help small businesses and nonprofits put technology to work through nestorek LLC.',
  description:
    'Nestor Salinas is a product management leader at Maxio (formerly Chargify) with a background in software development and solutions engineering, post-merger product integration experience, and hands-on AI expertise. Founder of nestorek LLC, a San Antonio technology and AI automation consulting practice.',
  location: 'San Antonio, TX',
  // Your LinkedIn "Open to work" is set to recruiters only, so this stays neutral by default.
  // Change to e.g. 'Open to product leadership roles · Hybrid or remote' when you're ready to say so publicly.
  availability: 'San Antonio, TX · Hybrid or remote',
  email: 'nestorasm88@gmail.com',
  company: {
    name: 'nestorek LLC',
    tagline: 'Practical technology and AI consulting for small businesses and nonprofits.',
  },
  // Optional: a Cal.com / Calendly link for consulting intro calls. Leave empty to hide.
  bookingUrl: '',
  // Optional: a Web3Forms access key (free at web3forms.com). Leave empty to fall back to a mailto form.
  web3formsKey: '',
  resumePdf: '', // e.g. '/Nestor-Salinas-Resume.pdf' once added to /public
  social: {
    linkedin: 'https://www.linkedin.com/in/nestor-salinas/',
    github: 'https://github.com/nestorsalinas88',
  },
};

export const skills: { group: string; items: string[] }[] = [
  {
    group: 'Product',
    items: [
      'Product strategy & roadmapping',
      'Customer discovery',
      'Cross-functional leadership',
      'Post-merger product integration',
      'Pricing & packaging',
      'Team management',
      'Go-to-market',
    ],
  },
  {
    group: 'AI',
    items: [
      'AI-powered product features',
      'AI coding agents',
      'Claude · Codex · Cursor · Copilot',
      'OpenRouter (multi-model)',
      'LLM workflow automation',
      'Multilingual AI communication',
    ],
  },
  {
    group: 'Technical',
    items: [
      'SaaS billing & subscriptions',
      'Revenue recognition',
      'REST APIs & integrations',
      'JavaScript / TypeScript',
      'Java & Spring',
      'SQL',
    ],
  },
  {
    group: 'Consulting',
    items: [
      'Small business IT',
      'Websites & web presence',
      'Workflow automation',
      'Solutions engineering',
      'Training & enablement',
      'Bilingual (English / Spanish)',
    ],
  },
];

export const education = [
  {
    school: 'Codeup',
    detail: 'Full-stack Java web development program (18 weeks, project-based)',
  },
  {
    school: 'Northeast Lakeview College',
    detail: 'College coursework',
  },
];

export const highlights = [
  {
    title: 'AI-native product leader',
    body: 'I build with Claude, Codex, Cursor, Copilot, and OpenRouter every day. I bring AI into the product, into how my team works, and into my clients\' businesses.',
    icon: 'spark',
  },
  {
    title: 'Post-merger integration',
    body: 'Helped bring Chargify and SaaSOptics together as Maxio: two products, two roadmaps, and two customer bases combined into one platform.',
    icon: 'merge',
  },
  {
    title: 'Engineer turned product leader',
    body: 'Software developer, then solutions engineer, then product manager. I can go deep on APIs with engineers and on revenue with finance.',
    icon: 'chart',
  },
];

export const services = [
  {
    title: 'IT setup & support',
    body: 'Devices, accounts, email, backups, and security basics. Set up correctly once, so your team can focus on the work.',
    icon: 'shield',
  },
  {
    title: 'Websites & online presence',
    body: 'Fast, modern websites, Google Business profiles, and booking or ordering flows that turn visitors into customers.',
    icon: 'globe',
  },
  {
    title: 'AI & workflow automation',
    body: 'Put AI to work in your business: automate quote-to-cash, lead follow-up, and customer messages in any language, using the right mix of SaaS tools and AI models.',
    icon: 'bolt',
  },
  {
    title: 'Product & SaaS advisory',
    body: 'Product strategy, pricing and packaging, and billing architecture for early-stage SaaS teams, from someone who has shipped it.',
    icon: 'chart',
  },
];
