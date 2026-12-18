import {MessageCircle} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurantData';

export function WhatsAppButton() {
  return (
    <a
      href={RESTAURANT_INFO.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Malhotri Suupra on WhatsApp"
      className="fixed right-4 bottom-4 z-30 inline-flex h-12 items-center gap-2 border border-emerald-400/40 bg-[#12261B] px-4 text-xs font-semibold tracking-wider text-emerald-100 uppercase shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#173324] focus-visible:outline-2 focus-visible:outline-emerald-400"
    >
      <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
