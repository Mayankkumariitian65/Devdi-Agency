import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/siteConfig';

export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DEVdi on WhatsApp"
      title="Chat with DEVdi on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2.5 rounded-full border border-[#35B8FF]/45 bg-[#09071A]/90 px-4 text-xs font-semibold text-white shadow-[0_14px_34px_-8px_rgba(139,25,255,0.65)] backdrop-blur-md transition-transform hover:scale-105"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#8B19FF] to-[#35B8FF] text-white">
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
