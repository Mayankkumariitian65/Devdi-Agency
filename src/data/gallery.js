import whatsapp01 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.44.56.jpeg';
import whatsapp02 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.44.57.jpeg';
import whatsapp03 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.44.58.jpeg';
import whatsapp04 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.44.59.jpeg';
import whatsapp05 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.50.22.jpeg';
import whatsapp06 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.50.23.jpeg';
import whatsapp07 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.50.23 (1).jpeg';
import whatsapp08 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.50.23 (2).jpeg';
import whatsapp09 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.50.24.jpeg';
import whatsapp10 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.50.24 (1).jpeg';
import whatsapp11 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.50.24 (2).jpeg';
import whatsapp12 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.50.25.jpeg';
import whatsapp13 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.51.39.jpeg';
import whatsapp14 from '../assets/images/gallery/WhatsApp Image 2026-12-11 at 12.51.39 (1).jpeg';
import img01 from '../assets/images/gallery/01-digital-universe.jpg';
import img02 from '../assets/images/gallery/02-creative-engineering.jpg';
import img03 from '../assets/images/gallery/03-brand-innovation.jpg';
import img04 from '../assets/images/gallery/04-interactive-technology.jpg';
import img05 from '../assets/images/gallery/05-creative-growth.jpg';

// Centralized 52-Image Gallery Registry (13 Slides × 4 Images per Slide)
// Slide 01 (Slots 01-04): Featured DEVdi stage, team sync, code & event captures.
// Slots 05-14: Full uploaded photography archive from sessions, DevFest & UI sprints.
// Slots 15-19: Original AI-generated 3D DEVdi studio visuals.
// Slots 20-52: Configurable placeholders ready for future uploads.

const curatedVisuals = [
  {
    slot: '01',
    title: 'Live Idea Presentation',
    category: 'Stage & Pitch',
    aspect: 'wide',
    accent: '#35B8FF',
    src: whatsapp01,
    alt: 'Team presenting a technology solution live on stage in front of attendees',
  },
  {
    slot: '02',
    title: 'Remote Collaboration',
    category: 'Team Sync',
    aspect: 'landscape',
    accent: '#8B19FF',
    src: whatsapp02,
    alt: 'Online team engineering collaboration session on laptop video meeting',
  },
  {
    slot: '03',
    title: 'Frontend Engineering',
    category: 'Code & Build',
    aspect: 'portrait',
    accent: '#A020F0',
    src: whatsapp03,
    alt: 'React JSX component and terminal workflow inside VS Code editor',
  },
  {
    slot: '04',
    title: 'Tech Community Showcase',
    category: 'Event Highlights',
    aspect: 'portrait',
    accent: '#35B8FF',
    src: whatsapp04,
    alt: 'Evening outdoor technology community banner for AI After Hours event',
  },
  {
    slot: '05',
    title: 'Evening Tech Meetup',
    category: 'Community Networking',
    aspect: 'portrait',
    accent: '#8B19FF',
    src: whatsapp05,
    alt: 'Developers and founders seated together at an evening outdoor tech gathering',
  },
  {
    slot: '06',
    title: 'Event Stage Production',
    category: 'Community Event',
    aspect: 'portrait',
    accent: '#35B8FF',
    src: whatsapp06,
    alt: 'Illuminated outdoor LED dance floor and audio setup at evening tech mixer',
  },
  {
    slot: '07',
    title: 'Robotics & System Session',
    category: 'Technical Workshop',
    aspect: 'landscape',
    accent: '#A020F0',
    src: whatsapp07,
    alt: 'VS Code configuration for ROS simulation packages displayed during workshop',
  },
  {
    slot: '08',
    title: 'Focused Build Sprint',
    category: 'Workspace & Code',
    aspect: 'portrait',
    accent: '#35B8FF',
    src: whatsapp08,
    alt: 'Developer working on laptop in collaborative workspace with project notes',
  },
  {
    slot: '09',
    title: 'Backend Planning Session',
    category: 'System Architecture',
    aspect: 'portrait',
    accent: '#8B19FF',
    src: whatsapp09,
    alt: 'Laptop displaying backend architecture planning during hackathon sprint',
  },
  {
    slot: '10',
    title: 'DevFest Patna Delegation',
    category: 'Tech Community',
    aspect: 'wide',
    accent: '#35B8FF',
    src: whatsapp10,
    alt: 'Group photograph of student developers and tech attendees at DevFest Patna',
  },
  {
    slot: '11',
    title: 'Startup Ecosystem Panel',
    category: 'DevFest Stage',
    aspect: 'landscape',
    accent: '#8B19FF',
    src: whatsapp11,
    alt: 'Speaker presenting Bihar Deeptech Startup perspective on the DevFest auditorium stage',
  },
  {
    slot: '12',
    title: 'Conference Closing Session',
    category: 'DevFest Highlights',
    aspect: 'landscape',
    accent: '#A020F0',
    src: whatsapp12,
    alt: 'Closing presentation slide on auditorium screen at DevFest Patna',
  },
  {
    slot: '13',
    title: 'Web Service UI Mockup',
    category: 'UI/UX Design',
    aspect: 'landscape',
    accent: '#35B8FF',
    src: whatsapp13,
    alt: 'Figma hero interface preview for IT services landing page on laptop screen',
  },
  {
    slot: '14',
    title: 'ServiceHub Dashboard UI',
    category: 'Product Interface',
    aspect: 'landscape',
    accent: '#8B19FF',
    src: whatsapp14,
    alt: 'ServiceHub admin analytics and booking overview UI design preview in Figma',
  },
  {
    slot: '15',
    title: 'Digital Universe',
    category: '3D Universe',
    aspect: 'wide',
    accent: '#35B8FF',
    src: img01,
    alt: 'Digital Universe — cinematic purple-blue 3D space with glowing stars and polyhedrons',
  },
  {
    slot: '16',
    title: 'Creative Engineering',
    category: '3D Architecture',
    aspect: 'tall',
    accent: '#8B19FF',
    src: img02,
    alt: 'Creative Engineering — futuristic translucent glass structure with code-inspired forms',
  },
  {
    slot: '17',
    title: 'Brand Innovation',
    category: 'Abstract Branding',
    aspect: 'square',
    accent: '#A020F0',
    src: img03,
    alt: 'Brand Innovation — abstract 3D brushed obsidian and iridescent glass ribbons',
  },
  {
    slot: '18',
    title: 'Interactive Technology',
    category: 'Holographic UI',
    aspect: 'wide',
    accent: '#35B8FF',
    src: img04,
    alt: 'Interactive Technology — floating holographic interface panels and wireframe waves',
  },
  {
    slot: '19',
    title: 'Creative Growth',
    category: 'Digital Momentum',
    aspect: 'portrait',
    accent: '#8B19FF',
    src: img05,
    alt: 'Creative Growth — ascending 3D crystalline spiral with violet and cyan light streams',
  },
];

const aspects = ['square', 'landscape', 'tall', 'wide', 'portrait'];
const categories = ['Studio Craft', '3D Exploration', 'UI Direction', 'Brand Visuals', 'Web Builds'];
const accents = ['#8B19FF', '#35B8FF', '#A020F0'];

const remainingSlots = Array.from({ length: 33 }, (_, index) => {
  const num = String(index + 20).padStart(2, '0');
  return {
    id: `gallery-${num}`,
    slot: num,
    title: `Exhibition Frame ${num}`,
    category: categories[index % categories.length],
    aspect: aspects[index % aspects.length],
    accent: accents[index % accents.length],
    src: '',
    alt: `DEVdi gallery upload placeholder ${num}`,
  };
});

export const galleryItems = [
  ...curatedVisuals.map((v) => ({ id: `gallery-${v.slot}`, ...v })),
  ...remainingSlots,
];

export const gallerySlides = Array.from(
  { length: Math.ceil(galleryItems.length / 4) },
  (_, slideIndex) => ({
    index: slideIndex,
    label: `Slide ${String(slideIndex + 1).padStart(2, '0')}`,
    items: galleryItems.slice(slideIndex * 4, slideIndex * 4 + 4),
  })
);
