import { MessageCircle } from 'lucide-react';
import { getWhatsAppURL } from '../../config/contact';

export default function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppURL()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with DEVdi on WhatsApp"
      title="Chat with DEVdi on WhatsApp (+91 8797787409)"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-14 items-center gap-2.5 rounded-full border border-[#25D366]/55 bg-[#09071A]/92 px-4 text-xs font-semibold text-white shadow-[0_14px_34px_-8px_rgba(37,211,102,0.45)] backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-[#25D366] hover:shadow-[0_18px_40px_-8px_rgba(37,211,102,0.65)]"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-[#25D366] to-[#128C7E] text-white shadow-[0_0_16px_rgba(37,211,102,0.45)] transition-transform duration-300 group-hover:scale-110">
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
