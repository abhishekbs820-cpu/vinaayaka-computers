import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/constants';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Location', href: '#location' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-alabaster/80 backdrop-blur-xl border-b border-ink/10 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Brand */}
          <a href="#top" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-lg overflow-hidden bg-white flex items-center justify-center shadow-md shadow-cobalt/20 group-hover:scale-105 transition-transform">
              <img
                src="/images/vinaayaka-computers-logo.png"
                alt="Vinaayaka Computers logo"
                className="h-9 w-9 rounded-lg object-contain"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold text-ink text-[15px] tracking-tight">
                Vinaayaka
              </span>
              <span className="font-display font-medium text-ink-muted text-[11px] tracking-wide">
                Computers
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-[14px] font-medium text-ink-soft hover:text-cobalt transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Call button */}
          <div className="flex items-center gap-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="hidden sm:flex items-center gap-2 bg-cobalt hover:bg-cobalt-dark text-white font-body font-semibold text-[13px] pl-3.5 pr-4 py-2.5 rounded-full transition-colors shadow-md shadow-cobalt/20"
            >
              <Phone className="w-4 h-4" strokeWidth={2.2} />
              <span className="font-mono">{PHONE_DISPLAY}</span>
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="sm:hidden flex items-center justify-center w-10 h-10 rounded-full bg-cobalt text-white"
            >
              <Phone className="w-4.5 h-4.5" strokeWidth={2.2} />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-alabaster/95 backdrop-blur-xl border-b border-ink/10">
          <div className="px-5 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-body text-[15px] font-medium text-ink-soft hover:text-cobalt transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </motion.nav>
  );
}
