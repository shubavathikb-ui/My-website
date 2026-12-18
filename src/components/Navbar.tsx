import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {RESTAURANT_INFO} from '../data/restaurantData';

const NAV_LINKS = [
  {label: 'About', href: '#about'},
  {label: 'Menu', href: '#menu'},
  {label: 'Specials', href: '#specials'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Contact', href: '#contact'},
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D4A853]/15 bg-[#0B0A09]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element wordmark */}
        <a
          href="#home"
          className="font-display text-xl font-semibold tracking-[0.14em] text-[#F5EFE6] transition-colors hover:text-[#D4A853] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A853] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {RESTAURANT_INFO.upperName}
        </a>

        {/* Zone 2: Clean single-line text navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#C8BFB2] md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 transition-colors duration-200 hover:text-[#F5EFE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4A853] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D4A853] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="hidden items-center justify-center bg-[#D4A853] px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0B0A09] uppercase transition-all duration-200 hover:bg-[#E5BD6F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4A853] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Reserve &amp; Contact
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-[#D4A853]/25 text-[#F5EFE6] transition-colors hover:border-[#D4A853] hover:text-[#D4A853] focus-visible:outline-2 focus-visible:outline-[#D4A853] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className="border-t border-[#D4A853]/15 bg-[#120F0D] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center px-3 text-base font-medium text-[#E5DDD0] transition-colors hover:bg-[#1E1814] hover:text-[#D4A853]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={handleNavClick}
              className="mt-2 flex min-h-[44px] items-center justify-center bg-[#D4A853] px-5 py-2.5 text-sm font-semibold tracking-wider text-[#0B0A09] uppercase transition-colors hover:bg-[#E5BD6F]"
            >
              Reserve &amp; Contact
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
