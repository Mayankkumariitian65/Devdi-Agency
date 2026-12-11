import kisanrouteImg from '../assets/images/projects/kisanroute-ai.png';
import knowledgeDonateImg from '../assets/images/projects/knowledge-donate.png';
import taruwarAgroImg from '../assets/images/projects/taruwar-agro.png';
import smartIndiaTravelImg from '../assets/images/projects/smart-india-travel.png';
import fixtrackImg from '../assets/images/projects/fixtrack.png';
import ecommerceImg from '../assets/images/projects/ecommerce-website.png';
import campusTrackerImg from '../assets/images/projects/campus-issue-tracker.png';
import mayankSalonImg from '../assets/images/projects/mayank-salon.png';

// Centralized Project Portfolio Data — Exact Order (Projects 1–8)
// Real project screenshots captured from each live deployment are imported above.
// Unknown technologies are intentionally left empty rather than invented.

export const projectFilterCategories = [
  'All Projects',
  'Agriculture',
  'Education',
  'Corporate',
  'Travel',
  'Civic Technology',
  'E-Commerce',
  'Business',
];

export const projectsData = [
  {
    id: 'kisanroute-ai',
    title: 'KisanRoute AI',
    category: 'Agriculture Technology / AI',
    filterCategory: 'Agriculture',
    description:
      'An agricultural technology and logistics platform focused on supporting farmers through bookings, mandi information, transport coordination, and delivery operations.',
    image: kisanrouteImg,
    liveUrl: 'https://kisanroute-frontend.vercel.app/',
    technologies: ['React', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    details:
      'Connects farmers, transport operators, and mandi workflows through structured booking slots, route coordination, and delivery operations.',
    visualTheme: 'agri-logistics',
    accent: '#35B8FF',
  },
  {
    id: 'knowledge-donate',
    title: 'Knowledge Donate',
    category: 'Education / Social Impact',
    filterCategory: 'Education',
    description:
      'A book donation platform that helps people donate books, submit requests, track orders, and manage the donation process.',
    image: knowledgeDonateImg,
    liveUrl: 'https://knowledge-donate-xa96.vercel.app/',
    technologies: ['React', 'JavaScript', 'CSS', 'React Router', 'Node.js', 'MongoDB'],
    details:
      'Facilitates book donations, student requests, order tracking, notifications, admin management, and delivery coordination.',
    visualTheme: 'knowledge-books',
    accent: '#8B19FF',
  },
  {
    id: 'taruwar-agro-industries',
    title: 'Taruwar Agro Industries',
    category: 'Corporate / Agriculture Industry',
    filterCategory: 'Corporate',
    description:
      'A professional digital presence for an agricultural business, presenting business information, products, and services.',
    image: taruwarAgroImg,
    liveUrl: 'https://agro-taruwar-website.vercel.app/',
    technologies: [],
    details:
      'Structured corporate showcase presenting Taruwar Agro Industries, its agricultural offerings, and business identity online.',
    visualTheme: 'agro-business',
    accent: '#35B8FF',
  },
  {
    id: 'smart-india-travel-planner',
    title: 'Smart India Travel Planner',
    category: 'Travel Technology',
    filterCategory: 'Travel',
    description:
      'A travel planning experience designed to help users explore destinations and plan journeys across India.',
    image: smartIndiaTravelImg,
    liveUrl: 'https://smart-india-travel-planner.vercel.app/',
    technologies: [],
    details:
      'Interactive journey planning interface enabling travelers to browse destinations and organize travel itineraries across India.',
    visualTheme: 'india-travel',
    accent: '#A020F0',
  },
  {
    id: 'fixtrack',
    title: 'FixTrack',
    category: 'AI / Civic Technology',
    filterCategory: 'Civic Technology',
    description:
      'A civic technology platform focused on road and pothole monitoring and digital infrastructure management.',
    image: fixtrackImg,
    liveUrl: 'https://fix-track-alpha.vercel.app/',
    technologies: [],
    details:
      'Digital infrastructure management concept enabling structured reporting and visibility into road and pothole maintenance issues.',
    visualTheme: 'civic-roads',
    accent: '#35B8FF',
  },
  {
    id: 'ecommerce-website',
    title: 'E-Commerce Website',
    category: 'E-Commerce',
    filterCategory: 'E-Commerce',
    description:
      'An e-commerce website experience for exploring products and online shopping.',
    image: ecommerceImg,
    liveUrl: 'https://ecommerce-assignment-indol.vercel.app/',
    technologies: [],
    details:
      'Modern storefront experience designed for browsing products, reviewing item details, and navigating an online shopping flow.',
    visualTheme: 'ecommerce-store',
    accent: '#8B19FF',
  },
  {
    id: 'campus-issue-tracker',
    title: 'Campus Issue Tracker',
    category: 'Campus Management',
    filterCategory: 'Education',
    description:
      'A campus issue management platform designed to organize and track reported campus problems.',
    image: campusTrackerImg,
    liveUrl: 'https://campus-issue-tracker-alpha.vercel.app/',
    technologies: [],
    details:
      'Streamlined campus reporting interface helping organize, prioritize, and track reported campus facilities and issues.',
    visualTheme: 'campus-tracker',
    accent: '#A020F0',
  },
  {
    id: 'mayank-salon',
    title: 'Mayank Salon',
    category: 'Business / Salon Website',
    filterCategory: 'Business',
    description:
      'A business website experience for a salon, presenting its services and online presence.',
    image: mayankSalonImg,
    liveUrl: 'https://sallon-six.vercel.app/',
    technologies: [],
    details:
      'Clean service showcase crafted for a salon brand to present offerings, aesthetic identity, and customer contact access.',
    visualTheme: 'salon-business',
    accent: '#35B8FF',
  },
];
