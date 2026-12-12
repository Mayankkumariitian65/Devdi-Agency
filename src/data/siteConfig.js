import { contactConfig, getWhatsAppURL } from '../config/contact';

// Centralized DEVdi Agency Configuration
// Contact email, WhatsApp number/message, media & social channels.

export const siteConfig = {
  brand: 'DEVdi',
  tagline: 'BUILD • CREATE • GROW',
  shortDescription:
    'DEVdi is a creative digital studio combining engineering, interactive 3D, design, and strategy to build digital experiences that move businesses forward.',
  // Optional: set path to uploaded logo image (e.g. '/assets/devdi-logo.png') to override inline SVG mark
  brandLogoUrl: '',
  // Optional: set paths to custom cinematic MP4/WebM videos (leave empty for poster fallback)
  media: {
    // Drop your generated showreel at public/assets/videos/devdi-about-showreel.mp4 or import from src/assets/videos/
    aboutShowreelVideoUrl: '',
    ctaVideoUrl: '',
  },
  contact: {
    // Official DEVdi Gmail address
    email: 'devdiagency@gmail.com',
    emailSubject: 'Project Enquiry',
    whatsappNumber: contactConfig.whatsappNumber,
    whatsappMessage: contactConfig.whatsappMessage,
  },
  social: {
    // Leave bracketed placeholder or empty string to keep unconfigured social buttons hidden
    linkedin: '[ADD LINKEDIN URL]',
    instagram: '[ADD INSTAGRAM URL]',
    facebook: '[ADD FACEBOOK URL]',
  },
};

export function isConfiguredUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed.startsWith('[') || trimmed === '#') return false;
  return /^https?:\/\//i.test(trimmed);
}

export function buildMailtoUrl(customSubject) {
  const email = siteConfig.contact.email;
  const subject = encodeURIComponent(customSubject || siteConfig.contact.emailSubject);
  return `mailto:${email}?subject=${subject}`;
}

export function buildWhatsAppUrl(customMessage) {
  return getWhatsAppURL(customMessage);
}
