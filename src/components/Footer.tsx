import {Mail, MapPin, MessageCircle, Navigation, Phone} from 'lucide-react';
import {RESTAURANT_INFO, type OpeningHourRow} from '../data/restaurantData';

interface FooterProps {
  hours: OpeningHourRow[];
  onOpenEditor: () => void;
}

export function Footer({hours, onOpenEditor}: FooterProps) {
  return (
    <footer className="border-t border-[#D4A853]/20 bg-[#080706] text-[#CFC6B8]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <a
              href="#home"
              className="font-display text-2xl font-semibold tracking-[0.14em] text-[#F5EFE6]"
            >
              {RESTAURANT_INFO.upperName}
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#A89E91]">
              {RESTAURANT_INFO.tagline} Crafted with warmth under the stewardship of proprietor{' '}
              {RESTAURANT_INFO.owner}.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D4A853] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#home" className="hover:text-[#F5EFE6]">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#F5EFE6]">
                  About Us
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:text-[#F5EFE6]">
                  Food Menu
                </a>
              </li>
              <li>
                <a href="#specials" className="hover:text-[#F5EFE6]">
                  Special Dishes
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#F5EFE6]">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#F5EFE6]">
                  Contact &amp; Map
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D4A853] uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4A853]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5 tabular-nums">
                <Phone className="h-4 w-4 shrink-0 text-[#D4A853]" aria-hidden="true" />
                <a href={`tel:${RESTAURANT_INFO.phone}`} className="hover:text-[#F5EFE6]">
                  {RESTAURANT_INFO.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#D4A853]" aria-hidden="true" />
                <a href={`mailto:${RESTAURANT_INFO.email}`} className="hover:text-[#F5EFE6]">
                  {RESTAURANT_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Hours & Connect Channels */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#D4A853] uppercase">
              Sample Hours &amp; Connect
            </h3>
            <ul className="mt-4 space-y-1.5 text-xs text-[#A89E91]">
              {hours.slice(0, 3).map((row) => (
                <li key={row.id} className="flex justify-between gap-2">
                  <span>{row.dayRange}</span>
                  <span className="text-[#E8C57B] tabular-nums">{row.hours}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={RESTAURANT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Malhotri Suupra on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D4A853]/25 bg-[#15110E] text-[#E8C57B] transition-colors hover:border-[#D4A853] hover:text-[#F5EFE6]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={RESTAURANT_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Malhotri Suupra on Google Maps"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D4A853]/25 bg-[#15110E] text-[#E8C57B] transition-colors hover:border-[#D4A853] hover:text-[#F5EFE6]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${RESTAURANT_INFO.email}`}
                aria-label="Email Malhotri Suupra"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D4A853]/25 bg-[#15110E] text-[#E8C57B] transition-colors hover:border-[#D4A853] hover:text-[#F5EFE6]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`tel:${RESTAURANT_INFO.phone}`}
                aria-label="Call Malhotri Suupra"
                className="inline-flex h-10 w-10 items-center justify-center border border-[#D4A853]/25 bg-[#15110E] text-[#E8C57B] transition-colors hover:border-[#D4A853] hover:text-[#F5EFE6]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#D4A853]/15 pt-8 text-xs text-[#8E8477] sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {RESTAURANT_INFO.name} · Proprietor:{' '}
            {RESTAURANT_INFO.owner}
          </p>
          <button
            type="button"
            onClick={onOpenEditor}
            className="text-xs font-medium text-[#D4A853] underline-offset-4 hover:underline"
          >
            Manage Menu &amp; Hours
          </button>
        </div>
      </div>
    </footer>
  );
}
