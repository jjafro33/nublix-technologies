// All company content lives here. Edit this file to update the website.
export const company = {
  name: 'Nublix Tech',
  url: 'https://nublixtech.vercel.app',
  // Add verified public contact details here. Empty values are hidden on the site.
  reviewUrl: 'https://g.page/r/CXxEFxfDE7inEBM/review',
  email: 'nublixtech@gmail.com',
  phone: '',
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/nublixtech' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nublix-tech-nt-286347431/' },
    { label: 'YouTube', url: 'https://www.youtube.com/@nublixtech' },
  ],
};

export const nav = [
  ['About', '#about'], ['Services', '#services'], ['Pricing', '#pricing'],
  ['Work', '#work'], ['Process', '#process'], ['Contact', '#contact'],
];

export const team = [
  { name: 'J. Jafro', role: 'Founder', initials: 'JJ', photo: '/team/jafro.webp' },
  { name: 'S. Akilesh', role: 'Co-founder', initials: 'SA', photo: '/team/akilesh.webp' },
  { name: 'D. Darin Fero', role: 'Co-founder', initials: 'DF', photo: '/team/fero.webp' },
  { name: 'R. T. Beslin', role: 'Co-founder', initials: 'RB', photo: '/team/beslin.webp' },
];

export const services = [
  { id: 'web', title: 'Website development',
    text: 'Fast, responsive websites built around what your business needs people to do.',
    detail: 'From a single landing page to a full online store. We plan the pages, design them, build them and help you put them live.',
    items: ['Business websites', 'Portfolio websites', 'E-commerce websites', 'Supermarket websites', 'Landing pages', 'Custom web applications'] },
  { id: 'design', title: 'UI/UX design',
    text: 'Clear, modern interfaces that feel obvious to use on any screen.',
    detail: 'We work out how people will move through your product, then design each screen. Existing sites can be redesigned without losing what already works.',
    items: ['Modern interface design', 'Responsive layouts', 'User experience design', 'Website redesign'] },
  { id: 'software', title: 'Software development',
    text: 'Custom systems that replace spreadsheets, paperwork and manual follow-ups.',
    detail: 'Web applications backed by a database, shaped around how your school or business actually runs, with the right access for each kind of user.',
    items: ['Custom web applications', 'Management systems', 'School and business solutions', 'Database-powered applications'] },
  { id: 'ai', title: 'AI integration',
    text: 'Practical AI features added where they save time or help your customers.',
    detail: 'We connect AI services to your product, from a chatbot that answers common questions to automation for repetitive work.',
    items: ['AI-powered applications', 'Intelligent chatbots', 'AI API integration', 'Automation solutions'] },
  { id: 'mobile', title: 'Mobile app development',
    text: 'Your product on the phone, as an Android app or an installable web app.',
    detail: 'We help you choose between a native Android build, wrapping your existing web app, or a Progressive Web App that installs from the browser.',
    items: ['Android applications', 'Web-to-app solutions', 'Progressive Web Apps'] },
  { id: 'brand', title: 'Digital branding',
    text: 'A consistent look for your business, from the logo to the graphics you post.',
    detail: 'A logo, colours and type that work together, plus the digital assets you need to use them.',
    items: ['Logo design', 'Brand identity', 'Digital graphics', 'Creative assets'] },
];

export const packages = [
  { id: 'starter', name: 'Starter website', price: '₹4,999',
    items: ['Basic business website', 'Responsive design', 'Essential pages', 'Contact section', 'Basic SEO setup'] },
  { id: 'business', name: 'Business website', price: '₹9,999',
    items: ['Professional multi-page website', 'Modern UI/UX', 'Responsive design', 'Contact form', 'Basic SEO', 'Deployment assistance'] },
  { id: 'advanced', name: 'Advanced web solution', price: '₹14,999',
    items: ['Custom website or web application', 'Database integration where required', 'Advanced functionality', 'Custom UI/UX', 'Deployment assistance'] },
  { id: 'custom', name: 'Custom project', price: null,
    items: ['E-commerce systems', 'Management platforms', 'AI-powered applications', 'Advanced business solutions'] },
];

/*
 * Add real projects only. The gallery builds itself from this list.
 * {
 *   name: 'Project name',
 *   category: 'Website',
 *   description: 'One or two sentences.',
 *   image: '/projects/name.webp',        // put the file in public/projects/
 *   url: 'https://live-project-link',
 *   tech: ['Only', 'verified', 'tools'], // optional
 * }
 */
export const projects = [
  { name: 'Commune', category: 'Messaging web app',
    description: 'A communication platform for chats, groups, and voice and video calls.',
    image: '/projects/commune.webp', url: 'https://communeweb.netlify.app/' },
  { name: 'Nuble Edu', category: 'Education web app',
    description: 'A learning platform that pairs an AI tutor with a video lesson library and quizzes.',
    image: '/projects/nuble-edu.webp', url: 'https://nubleedu.vercel.app/' },
  { name: 'JJ Moviez', category: 'Streaming website',
    description: 'A movie browsing and streaming interface focused on Tamil cinema.',
    image: '/projects/jj-moviez.webp' },
  { name: 'Nuble Gamez', category: 'Browser games website',
    description: 'An online arcade of classic, puzzle and multiplayer games that play in the browser.',
    image: '/projects/nuble-gamez.webp' },
  { name: 'JJ Muzix', category: 'Music web app',
    description: 'A music listening web app.',
    image: '/projects/jj-muzix.webp' },
];

export const reasons = [
  'Affordable digital solutions', 'Modern design approach', 'Custom-built solutions',
  'Direct team communication', 'Responsive development', 'Complete project delivery',
  'No outsourcing and no rotating contractors',
];

export const process = [
  ['Discover', 'Understand the idea and requirements.'],
  ['Plan', 'Prepare the structure and development strategy.'],
  ['Design', 'Create the UI/UX and visual direction.'],
  ['Develop', 'Build and integrate the solution.'],
  ['Test', 'Check functionality, responsiveness and quality.'],
  ['Deliver', 'Deploy and hand over the completed project.'],
];

export const projectTypes = ['Starter website', 'Business website', 'Advanced web solution', 'E-commerce', 'Management system', 'AI integration', 'Mobile app', 'UI/UX design', 'Digital branding', 'Something else'];
export const budgets = ['₹4,999 to ₹9,999', '₹9,999 to ₹14,999', '₹14,999 to ₹50,000', 'Above ₹50,000', 'Not sure yet'];
export const contactMethods = ['Email', 'Phone call', 'WhatsApp'];
