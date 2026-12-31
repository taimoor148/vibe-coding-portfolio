export const projects = [
  {
    slug: 'ingenious-group',
    title: 'Ingenious Group',
    label: 'Ingenious Group · Sydney',
    category: 'Home services · Website concept',
    url: 'https://ingeniousgroup-tau.vercel.app/',
    color: '#e6b52d',
    image: 'https://image.thum.io/get/width/1200/crop/800/noanimate/https://ingeniousgroup-tau.vercel.app/',
    word: 'INGENIOUS',
    description: 'A conversion-focused website concept for a Sydney building contractor, bringing fencing, gates, decks, roofing and renovation services together under one brand.',
    features: ['Multi-service builder presentation', 'Project and service showcases', 'Quote enquiry form and chat assistant'],
    tech: ['Astro', 'JavaScript', 'CSS'],
  },
  {
    slug: 'opoc-architects',
    title: 'OPOC Architects',
    label: 'OPOC Architects & Builders',
    category: 'Architecture · Website concept',
    url: 'https://opoc-architects-concept.vercel.app/',
    color: '#8d79b8',
    image: 'https://www.opocarchitects.com/wp-content/uploads/2025/02/Front-Elevation-Daylight-1024x709.webp',
    word: 'OPOC',
    description: 'A premium architecture and builders website concept showcasing the studio, its services and selected work.',
    features: ['Architecture and construction presentation', 'Selected project showcase', 'Responsive website experience'],
    tech: ['Astro', 'JavaScript', 'CSS'],
  },
  {
  slug: 'mexi-bean-express',
  title: 'Mexi Bean Express',
  label: 'Mexi Bean Express Website Redesign',
  category: 'Hospitality · Website concept',
  url: 'https://mexi-bean-express-lyart.vercel.app/',
  color: '#a8d5ba',
  image: 'https://mexi-bean-express-lyart.vercel.app/taco.webp',
  word: 'MEXI BEAN',
  description: 'An independent mobile-first redesign concept for the Huddersfield restaurant, based on an audit of its website. The demo gives customers a direct route to the existing Just Eat ordering page.',
  features: ['One-tap ordering for Huddersfield', 'Filterable menu highlights', 'Scroll-linked food imagery'],
  tech: ['HTML', 'CSS', 'JavaScript'],
 },
{slug:'law-firm',title:'Justice Desk',label:'Law Firm Website',category:'Legal · Website concept',url:'https://law-website-flame.vercel.app/',color:'#b69b76',image:'/project-0.jpg',word:'JUSTICE',description:'A legal-services website with practice-area navigation, attorney profiles and consultation calls to action.',features:['Practice-area presentation','Attorney and firm information','Consultation entry points'],tech:[]},
 {slug:'construction',title:'PrimeBuild',label:'Construction Website',category:'Architecture · Website concept',url:'https://construction-website-bice-pi.vercel.app/',color:'#dd9b57',image:'/project-1.jpg',word:'BUILD',description:'An architectural construction showcase with project galleries, a before-and-after comparison and an instant estimate interface.',features:['Featured project gallery','Before-and-after comparison','Interactive estimate interface'],tech:[]},
 {slug:'salon',title:'Glitz & Glam',label:'Glitz & Glam Salon',category:'Beauty · Website concept',url:'https://glitz-glam-salon.vercel.app/',color:'#d5a4c5',image:'/project-2.jpg',word:'BLOOM',description:'A beauty and salon experience featuring services, appointment calls to action and a detailed FAQ. The live demo currently uses Luxe & Bloom branding.',features:['Salon service presentation','Appointment entry points','Frequently asked questions'],tech:[]},
 {slug:'veloce',title:'Veloce',label:'Veloce Automotive',category:'Automotive · Website concept',url:'https://veloce-website-azure.vercel.app/',color:'#e96845',image:'/project-3.jpg',word:'VELOCE',description:'An imaginary performance-car brand brought to life through a model catalogue, specifications, gallery and test-drive request interface.',features:['Filterable model catalogue','Vehicle specification displays','Test-drive request interface'],tech:[]},
 {
  slug: 'ridgeline-roofing',
  title: 'Ridgeline Roofing',
  label: 'Ridgeline Roofing & Exteriors',
  category: 'Home services · Website concept',
  url: 'https://ridgeline-roofing-mu.vercel.app/',
  color: '#e8ad74',
  image: 'https://ridgeline-roofing-mu.vercel.app/media/hero-800.webp',
  word: 'RIDGELINE',
  description: 'A roofing and exteriors website concept with a project gallery, an interactive before-and-after comparison and a dedicated estimate request page.',
  features: ['Roofing and exterior services', 'Interactive before-and-after comparison', 'Project gallery and estimate request page'],
  tech: ['Astro'],
 },
 {slug:'leadpilot',title:'LeadPilot',label:'LeadPilot CRM',category:'Product · Web application',url:'https://leadpilot-astro.vercel.app/app',color:'#8fa8ed',image:null,word:'LEADPILOT',description:'A CRM workspace whose public sign-in page introduces lead imports, quotes and scheduled follow-ups. Workspace functionality requires authentication and has not been independently tested.',features:['Public sign-in interface','Account creation entry point','Lead, quote and follow-up product positioning'],tech:['Astro']},
];

const shots = 'https://raw.githubusercontent.com/taimoor148/vibe-coding-portfolio/phase-2/real-project-screenshots/public/images/projects/';
const thumbs: Record<string, string> = { 'mexi-bean-express': 'mexi-bean', 'law-firm': 'justice-desk', construction: 'primebuild', salon: 'glitz-glam', veloce: 'veloce', 'ridgeline-roofing': 'ridgeline', leadpilot: 'leadpilot' };
for (const p of projects) {
  if (thumbs[p.slug]) p.image = shots + thumbs[p.slug] + '.jpg';
  if (p.slug === 'opoc-architects') p.image = 'https://image.thum.io/get/width/1200/crop/857/noanimate/' + p.url;
}
