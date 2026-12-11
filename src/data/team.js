import mayankPhoto from '../assets/images/team/mayank.webp.jpeg';
import harshuPhoto from '../assets/images/team/harshu.webp.jpeg';
import khushiPhoto from '../assets/images/team/khushi.webp.jpeg';
import ritikPhoto from '../assets/images/team/ritik.webp.jpeg';
import divyaPhoto from '../assets/images/team/Divya.webp.jpeg';
import ratanPhoto from '../assets/images/team/Ratan.wevp.jpeg';

export const teamMembers = [
  {
    id: 'mayank-kumar',
    slug: 'mayank-kumar',
    name: 'Mayank Kumar',
    education: 'B.Tech CSE (AI & ML) student',
    introduction:
      'B.Tech CSE (AI & ML) student exploring software development, frontend and backend engineering, modern web technologies, and AI/ML concepts.',
    focusAreas: ['Software Development', 'Frontend & Backend Engineering', 'AI & ML'],
    photoUrl: mayankPhoto,
    linkedinUrl: '[ADD LINKEDIN URL]',
    accent: '#8B19FF',
  },
  {
    id: 'harshu',
    slug: 'harshu',
    name: 'Harshu',
    education: 'MCA Graduate',
    introduction:
      'MCA graduate interested in software engineering, technical optimization, and search visibility strategies for modern web platforms.',
    focusAreas: ['Software Engineering', 'Technical Optimization', 'SEO Interests'],
    photoUrl: harshuPhoto,
    linkedinUrl: '[ADD LINKEDIN URL]',
    accent: '#35B8FF',
  },
  {
    id: 'kushi',
    slug: 'kushi',
    name: 'Kushi',
    education: 'B.Tech CSE (AI & ML) student',
    introduction:
      'B.Tech CSE (AI & ML) student exploring software development, frontend/backend engineering, and emerging AI/ML technologies.',
    focusAreas: ['Software Development', 'Web Engineering', 'AI & ML'],
    photoUrl: khushiPhoto,
    linkedinUrl: '[ADD LINKEDIN URL]',
    accent: '#A020F0',
  },
  {
    id: 'ritik',
    slug: 'ritik',
    name: 'Ritik',
    education: 'BCA student',
    introduction:
      'BCA student interested in application development, structured programming, and practical modern web technologies.',
    focusAreas: ['Application Development', 'Programming', 'Web Technologies'],
    photoUrl: ritikPhoto,
    linkedinUrl: '[ADD LINKEDIN URL]',
    accent: '#35B8FF',
  },
  {
    id: 'divya',
    slug: 'divya',
    name: 'Divya',
    education: 'MBA student',
    introduction:
      'MBA student interested in business strategy, digital marketing, and sustainable business growth for modern brands.',
    focusAreas: ['Business Strategy', 'Digital Marketing', 'Business Growth'],
    photoUrl: divyaPhoto,
    linkedinUrl: '[ADD LINKEDIN URL]',
    accent: '#8B19FF',
  },
  {
    id: 'ratan',
    slug: 'ratan',
    name: 'Ratan',
    education: 'B.Tech CSE (AI & ML) student',
    introduction:
      'B.Tech CSE (AI & ML) student exploring software development, frontend/backend engineering, AI/ML, and modern web technology.',
    focusAreas: ['Software Development', 'Web Engineering', 'AI & ML'],
    photoUrl: ratanPhoto,
    linkedinUrl: '[ADD LINKEDIN URL]',
    accent: '#35B8FF',
  },
];

export function getTeamMemberBySlug(slug) {
  return teamMembers.find((member) => member.slug === slug) || null;
}
