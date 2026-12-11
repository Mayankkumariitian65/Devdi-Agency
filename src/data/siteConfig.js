// Centralized DEVdi Agency Configuration
// Replace placeholder values with your live assets, contact email, WhatsApp number, and social URLs.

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
    // Replace with digits + country code (no '+' or spaces), e.g. "919876543210"
    whatsappNumber: 'YOUR_WHATSAPP_NUMBER',
    whatsappMessage:
      'Hello DEVdi! I visited your website and would like to discuss a project.',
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
  const raw = siteConfig.contact.whatsappNumber || '';
  const digits = raw.includes('YOUR_WHATSAPP') ? 'YOUR_WHATSAPP_NUMBER' : raw.replace(/[^\d]/g, '');
  const text = encodeURIComponent(customMessage || siteConfig.contact.whatsappMessage);
  return `https://wa.me/${digits}?text=${text}`;
}
