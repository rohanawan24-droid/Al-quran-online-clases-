import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/academyData';

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    'Assalamu Alaikum! I would like to learn more about Al Quran Online Classes.'
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Al Quran Online Classes on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#0B3B2E] hover:bg-[#115240] text-white border border-[#D4AF37]/70 shadow-lg transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
    >
      <MessageCircle className="w-5 h-5 text-[#F5EBD0]" />
    </a>
  );
}
