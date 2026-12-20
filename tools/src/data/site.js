// All company content lives here. Edit this file, then run `npm run build` to regenerate the pages.
export const SITE = 'https://nublixtech.vercel.app'; // used for canonical, social-share and sitemap URLs
export const TODAY = 'December 13, 2026'; // "last updated" date shown on the legal pages

export const company = {
  name: 'Nublix Tech',
  email: 'nublixtech@gmail.com',
  phone: '+91 89031 11221', // also the WhatsApp number
  whatsapp: '918903111221',
  location: 'Midalakadu, Kanniyakumari, Tamil Nadu, India',
  founded: 'December 2025',
  reviewUrl: 'https://g.page/r/CXxEFxfDE7inEBM/review',
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/nublixtech' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/nublix-tech-nt-286347431/' },
    { label: 'YouTube', url: 'https://www.youtube.com/@nublixtech' },
  ],
  // The Web3Forms access key is public and intended for client-side use.
  forms: {
    contact: 'https://api.web3forms.com/submit',
    contactAccessKey: '24535d22-5bc2-4da9-95f3-5cdec7525ac5',
    careers: 'https://formspree.io/f/mrpzepjy',
  },
};

// Header links (desktop). The full list is used by the mobile menu and footer.
export const nav = [
  ['About', 'about.html'], ['Services', 'services.html'], ['Projects', 'projects.html'], ['Team', 'developers.html'],
  ['Pricing', 'pricing.html'], ['Process', 'process.html'], ['Contact', 'contact.html'],
];
export const menu = [
  ['Home', 'index.html'], ['About', 'about.html'], ['Services', 'services.html'], ['Projects', 'projects.html'],
  ['Team', 'developers.html'], ['Technologies', 'technologies.html'], ['Process', 'process.html'],
  ['Pricing', 'pricing.html'], ['Insights', 'blog.html'], ['Contact', 'contact.html'],
];
export const footerLinks = [
  // Live project websites (filled in from the projects list below)
  ['Studio', [['About', 'about.html'], ['Team', 'developers.html'], ['Careers', 'careers.html'], ['Insights', 'blog.html']]],
  ['Work with us', [['Services', 'services.html'], ['Pricing', 'pricing.html'], ['Process', 'process.html'], ['Technologies', 'technologies.html']]],
  ['Resources', [['Projects', 'projects.html'], ['Reviews', 'testimonials.html'], ['FAQ', 'faq.html'], ['Contact', 'contact.html']]],
];
// Added after `projects` is defined: footer column "Live projects" with each project's website.
// Section dots on the home page
export const dots = [['About', '#about'], ['Services', '#services'], ['Pricing', '#pricing'], ['Work', '#work'], ['Process', '#process'], ['Contact', '#contact']];

export const team = [
  { name: 'J. Jafro', short: 'Founder and CEO', role: 'Founder and CEO', photo: 'jaf.png',
    tags: ['JavaScript', 'React', 'Firebase', 'Claude', 'UI systems'],
    links: [['Email', 'mailto:jjafro@hotmail.com'], ['GitHub', 'https://github.com/jjafro33'], ['LinkedIn', 'https://www.linkedin.com/in/jafro-j-a18102368']] },
  { name: 'S. Akilesh', short: 'Project Manager', role: 'Project Manager and co-founder', photo: 'aki.png',
    tags: ['Python', 'Unity', 'Databases', 'DevOps', 'Security'],
    links: [['Email', 'mailto:s-akilesh@nublixtech.com']] },
  { name: 'D. Darin Fero', short: 'Tech Lead', role: 'Tech Lead and co-founder', photo: 'fer.png',
    tags: ['Figma', 'Design systems', 'Prototyping', 'Motion', 'Branding'],
    links: [['Email', 'mailto:darinfero2424@gmail.com']] },
  { name: 'R. T. Beslin', short: 'COO', role: 'Chief Operating Officer (COO) and co-founder', photo: 'bes.png',
    tags: ['MySQL', 'Project management', 'Client relations', 'Documentation', 'Agile'],
    links: [['Email', 'mailto:beslingmail@gmail.com'], ['GitHub', 'https://github.com/beslingmail'], ['LinkedIn', 'https://www.linkedin.com/in/beslin-r-t-a40088450/']] },
  { name: 'John Nikson', short: 'CTO', role: 'Chief Technology Officer (CTO) and web developer', photo: 'jn.png',
    tags: ['Claude', 'AI'],
    links: [['Email', 'mailto:johnnikson18@gmail.com'], ['LinkedIn', 'https://www.linkedin.com/in/johnnikson/']] },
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
 * Real projects only. The gallery builds itself from this list.
 *   image: file in the site root.  url: live link (leave out if there isn't one yet).
 *   tech: only tools you can confirm were used. Leave it empty to hide the list.
 */
export const projects = [
  { name: 'JJ Muzix', schema: 'WebApplication', appCategory: 'MultimediaApplication', category: 'Music streaming web app',
    description: 'A music streaming web app with a dark, focused interface. The studio’s first web build, made by J. Jafro.',
    image: 'jjposter.png', url: 'https://jjmuzix3.vercel.app/', tech: ['HTML', 'JavaScript', 'Firebase'] },
  { name: 'Nuble Edu', schema: 'WebApplication', appCategory: 'EducationalApplication', category: 'Education web app',
    description: 'A learning platform with grade-based quizzes and lessons, and an AI study assistant built in.',
    image: 'eduposter.png', url: 'https://nubleedu.vercel.app/', tech: ['JavaScript', 'OpenRouter API', 'LocalStorage'] },
  { name: 'Commune', schema: 'WebApplication', appCategory: 'CommunicationApplication', category: 'Communication web app',
    description: 'A communication web app for chatting and calling.',
    image: 'composter.png', url: 'https://communeweb.vercel.app/', tech: [] },
  { name: 'Nuble Gamez', schema: 'WebSite', appCategory: '', category: 'Browser games website',
    description: 'An online arcade of games that play in the browser.',
    image: 'ng.png', url: 'https://nublegamez.vercel.app/', tech: [] },
  { name: 'JJ Moviez', schema: 'WebSite', appCategory: '', category: 'Streaming website',
    description: 'A movie browsing and streaming website focused on Tamil cinema.',
    image: 'jm.png', tech: ['HTML5', 'CSS3', 'Vercel'] },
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

// Technologies page: taken from the skills the team lists and from the live projects. Add only what you really use.
export const tech = [
  ['Front end', ['HTML', 'CSS', 'JavaScript', 'React']],
  ['Back end and data', ['Python', 'Firebase', 'MySQL']],
  ['AI', ['OpenRouter API', 'Claude']],
  ['Design', ['Figma', 'Design systems', 'Prototyping', 'Motion']],
  ['Games', ['Unity']],
  ['Hosting and operations', ['Vercel', 'DevOps', 'Security']],
];

export const timeline = [
  ['December 2025', 'Founded', 'Nublix Tech starts as a small, student-led group of four founders.'],
  ['Early 2026', 'First web build', 'JJ Muzix, a music streaming web app, becomes the studio’s first web build, made by J. Jafro.'],
  ['Since then', 'More products', 'Nuble Edu, Commune, Nuble Gamez and JJ Moviez follow. Each one is live or in the project list.'],
  ['Now', 'Taking on client work', 'Websites, software, AI integration, mobile apps and branding, at prices that fit your budget.'],
];

export const faq = [
  ['What do you build?', 'Websites, UI/UX design, custom software, AI integration, mobile apps and digital branding. The services page lists what each one covers.'],
  ['How much does a website cost?', 'Starter websites start from ₹4,999, business websites from ₹9,999 and advanced web solutions from ₹14,999. These are indicative starting prices. The final price depends on complexity, features, integrations, hosting and maintenance, and we agree a custom quotation before we begin.'],
  ['How does payment work?', 'We agree a custom quotation first. An advance payment is made before development begins, and the remaining amount follows the agreed project milestones. This website does not take online payments.'],
  ['What is not included in the price?', 'Maintenance or hosting charges are additional where applicable. We state them in your quotation.'],
  ['How do I start a project?', 'Send an enquiry from the contact page, email us or message us on WhatsApp. A rough idea is enough to start.'],
  ['Who will work on my project?', 'The Nublix Tech team. We do not outsource and we do not rotate contractors, so you speak to the people building your project.'],
  ['Can you build a mobile app?', 'Yes. We can build an Android app, wrap your existing web app, or build a Progressive Web App that installs from the browser. We help you choose.'],
];

export const projectTypes = ['Starter website', 'Business website', 'Advanced web solution', 'E-commerce', 'Management system', 'AI integration', 'Mobile app', 'UI/UX design', 'Digital branding', 'Something else'];
export const budgets = ['₹4,999 to ₹9,999', '₹9,999 to ₹14,999', '₹14,999 to ₹50,000', 'Above ₹50,000', 'Not sure yet'];
export const contactMethods = ['Email', 'Phone call', 'WhatsApp'];

footerLinks.push(['Live projects', projects.filter((p) => p.url).map((p) => [p.name, p.url])]);
