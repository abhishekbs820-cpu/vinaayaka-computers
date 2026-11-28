import { Phone, MapPin } from 'lucide-react';
import { SHOP_ADDRESS, PHONE_TEL, PHONE_DISPLAY, WHATSAPP_LINK } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-ink text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg overflow-hidden bg-white flex items-center justify-center">
                <img
                  src="/images/vinaayaka-computers-logo.png"
                  alt="Vinaayaka Computers logo"
                  className="h-9 w-9 rounded-lg object-contain"
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-[15px] tracking-tight">Vinaayaka</span>
                <span className="font-display font-medium text-white/60 text-[11px] tracking-wide">Computers</span>
              </div>
            </div>
            <p className="mt-4 font-body text-white/60 text-[13.5px] leading-[1.6] max-w-xs">
              Your trusted neighbourhood shop for printer repairs, cartridge refills,
              laptop service & stationery in Pragathi Nagar, Electronic City.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display font-semibold text-[14px] uppercase tracking-wider text-white/50">
              Quick Links
            </h4>
            <div className="mt-4 flex flex-col gap-2.5">
              {[
                { label: 'Services', href: '#services' },
                { label: 'Why Choose Us', href: '#why-us' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'Visit Us', href: '#location' },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="font-body text-white/70 hover:text-cobalt-light text-[14px] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-[14px] uppercase tracking-wider text-white/50">
              Get in Touch
            </h4>
            <div className="mt-4 flex flex-col gap-3">
              <a href={`tel:${PHONE_TEL}`} className="flex items-center gap-2.5 group">
                <Phone className="w-4 h-4 text-cobalt-light flex-shrink-0" strokeWidth={2} />
                <span className="font-mono text-[13px] text-white/80 group-hover:text-white transition-colors">{PHONE_DISPLAY}</span>
              </a>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="font-body text-[13px] text-white/70 hover:text-cobalt-light transition-colors">
                Chat on WhatsApp
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cobalt-light flex-shrink-0 mt-0.5" strokeWidth={2} />
                <span className="font-body text-white/60 text-[13px] leading-[1.5]">{SHOP_ADDRESS}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-body text-white/40 text-[12px]">
            © {new Date().getFullYear()} Vinaayaka Computers. All rights reserved.
          </p>
          <p className="font-mono text-white/40 text-[11px]">
            Pragathi Nagar · Electronic City · Bengaluru
          </p>
        </div>
      </div>
    </footer>
  );
}
