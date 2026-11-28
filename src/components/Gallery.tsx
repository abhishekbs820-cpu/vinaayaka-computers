import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';

const GALLERY_ITEMS = [
  {
    src: '/images/vinaayaka-computers-shop-pragathi-nagar.png',
    caption: 'Pragathi Nagar Storefront',
    alt: 'Vinaayaka Computers storefront and signboard in Pragathi Nagar, Bengaluru',
  },
  {
    src: '/images/printer-repair-service-electronic-city.jpg',
    caption: 'Laser Printer Assembly Repair',
    alt: 'Vinaayaka Computers laser printer assembly repair workbench in Pragathi Nagar, Bengaluru',
  },
  {
    src: '/images/toner-cartridge-refilling-bengaluru.jpg',
    caption: 'Genuine Toner Drum Servicing',
    alt: 'Vinaayaka Computers toner cartridge with green drum for servicing in Pragathi Nagar, Bengaluru',
  },
  {
    src: '/images/laptop-hardware-repair-pragathi-nagar.jpg',
    caption: 'Laptop Motherboard & Cooling Service',
    alt: 'Vinaayaka Computers opened laptop motherboard and cooling repair in Pragathi Nagar, Bengaluru',
  },
  {
    src: '/images/printer-gear-replacement-technician.png',
    caption: 'Precision Printer Gear Replacement',
    alt: 'Vinaayaka Computers technician holding printer gear assembly in Pragathi Nagar, Bengaluru',
  },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = () => setSelectedIndex(null);
  const showPrevious = () => setSelectedIndex((current) => current === null ? null : (current - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
  const showNext = () => setSelectedIndex((current) => current === null ? null : (current + 1) % GALLERY_ITEMS.length);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  return (
    <section id="workbench" className="py-20 md:py-28 bg-ink/[0.03]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-[12px] font-semibold text-cobalt uppercase tracking-wider">
              Behind the Service
            </span>
            <h2 className="mt-3 font-display font-bold text-ink text-[30px] sm:text-[40px] tracking-tight leading-[1.1] text-balance">
              Real repairs at our
              <span className="text-ink-muted"> workbench.</span>
            </h2>
          </div>
          <p className="font-body text-ink-soft text-[14px] leading-[1.6] max-w-xs">
            A closer look at the careful, hands-on work that happens every day in Pragathi Nagar.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-5 gap-3 sm:gap-4">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.button
              key={item.src}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedIndex(index)}
              className={`group relative text-left overflow-hidden rounded-2xl bg-ink shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 ${index === 0 ? 'col-span-2 md:col-span-1' : ''}`}
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4 bg-gradient-to-t from-black/80 via-black/30 to-transparent pt-12">
                <div className="flex items-end justify-between gap-2">
                  <span className="font-body font-semibold text-white text-[12px] sm:text-[13px] leading-[1.3]">
                    {item.caption}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-white/80 flex-shrink-0" strokeWidth={2} />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/90 backdrop-blur-sm p-5 sm:p-10 flex items-center justify-center"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded repair photo"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-full flex flex-col items-center"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={GALLERY_ITEMS[selectedIndex].src}
                alt={GALLERY_ITEMS[selectedIndex].alt}
                className="max-h-[78vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
              />
              <p className="mt-4 font-body font-semibold text-white text-[14px] text-center">
                {GALLERY_ITEMS[selectedIndex].caption}
              </p>
              <button type="button" onClick={closeLightbox} aria-label="Close photo" className="absolute -top-3 -right-3 sm:top-0 sm:-right-14 w-10 h-10 rounded-full bg-white text-ink flex items-center justify-center shadow-lg hover:bg-cobalt hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
              <button type="button" onClick={showPrevious} aria-label="Previous photo" className="absolute top-1/2 -left-3 sm:-left-16 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-ink flex items-center justify-center shadow-lg hover:bg-cobalt hover:text-white transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button type="button" onClick={showNext} aria-label="Next photo" className="absolute top-1/2 -right-3 sm:-right-16 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-ink flex items-center justify-center shadow-lg hover:bg-cobalt hover:text-white transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
