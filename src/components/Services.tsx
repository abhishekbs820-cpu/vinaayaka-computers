import { motion } from 'framer-motion';
import { Printer, Droplet, Laptop, BookOpen, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/constants';

const SERVICES = [
  {
    icon: Printer,
    title: 'Printer Repair & Servicing',
    desc: 'HP, Epson, Brother & multi-brand repairs. Paper jams, printhead cleaning, and genuine spare parts with honest diagnostics.',
    tags: ['HP', 'Epson', 'Brother', 'Genuine Parts'],
    accent: 'cobalt',
    image: '/images/printer-repair-service-electronic-city.jpg',
    alt: 'Vinaayaka Computers laser printer repair workbench in Pragathi Nagar, Bengaluru',
  },
  {
    icon: Droplet,
    title: 'Ink & Toner Cartridge Refilling',
    desc: 'Quick turnaround, smudge-free prints, and budget-friendly refills for both home and office use. Quality ink, fair prices.',
    tags: ['Quick Turnaround', 'Smudge-Free', 'Budget-Friendly'],
    accent: 'amber',
    image: '/images/toner-cartridge-refilling-bengaluru.jpg',
    alt: 'Vinaayaka Computers toner cartridge refilling and green drum servicing in Pragathi Nagar, Bengaluru',
  },
  {
    icon: Laptop,
    title: 'Laptop & Desktop Repair',
    desc: 'OS installation, virus removal, data recovery, and doorstep technician support across Electronic City.',
    tags: ['In-Store & Home Visit', 'Data Recovery', 'Doorstep Support'],
    accent: 'cobalt',
    image: '/images/laptop-hardware-repair-pragathi-nagar.jpg',
    alt: 'Vinaayaka Computers laptop hardware repair and cooling service in Pragathi Nagar, Bengaluru',
  },
  {
    icon: BookOpen,
    title: 'Student & Office Stationery',
    desc: 'School & college notebooks, pens, files, printouts, and computer accessories — everything you need under one roof.',
    tags: ['Notebooks', 'Pens & Files', 'Printouts', 'Accessories'],
    accent: 'amber',
    image: '/images/student-office-stationery-pragathi-nagar.webp',
    alt: 'Student and office stationery supplies at Vinaayaka Computers in Pragathi Nagar, Bengaluru',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-[12px] font-semibold text-cobalt uppercase tracking-wider">
            Our Services
          </span>
          <h2 className="mt-3 font-display font-bold text-ink text-[30px] sm:text-[40px] tracking-tight leading-[1.1] text-balance">
            Everything your printer, laptop & desk needs —
            <span className="text-ink-muted"> all in one shop.</span>
          </h2>
        </motion.div>

        {/* Bento grid */}
        <div className="mt-12 grid md:grid-cols-2 gap-5">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            const isCobalt = service.accent === 'cobalt';
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative bg-white rounded-2xl border border-ink/10 p-7 sm:p-8 shadow-sm hover:shadow-lg hover:shadow-ink/5 transition-shadow overflow-hidden"
              >
                {/* Decorative corner */}
                <div className={`absolute top-0 right-0 w-32 h-32 ${isCobalt ? 'bg-cobalt/5' : 'bg-amber/5'} rounded-bl-full -z-0 group-hover:scale-150 transition-transform duration-500`} />

                <div className="relative">
                  {service.image ? (
                    <div className="-mx-7 -mt-7 sm:-mx-8 sm:-mt-8 mb-7 aspect-[16/10] overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : null}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isCobalt ? 'bg-cobalt/10' : 'bg-amber/10'
                  }`}>
                    <Icon className={`w-6 h-6 ${isCobalt ? 'text-cobalt' : 'text-amber'}`} strokeWidth={2} />
                  </div>

                  <h3 className="mt-5 font-display font-bold text-ink text-[20px] tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 font-body text-ink-soft text-[14.5px] leading-[1.6]">
                    {service.desc}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`font-mono text-[11px] font-medium px-2.5 py-1 rounded-full ${
                          isCobalt ? 'bg-cobalt/8 text-cobalt-dark' : 'bg-amber/10 text-amber-dark'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={buildWhatsAppLink(`Hello Vinaayaka Computers, I'm interested in your ${service.title} service. Please assist me.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1.5 font-body font-semibold text-[13px] text-ink hover:text-cobalt transition-colors"
                  >
                    Enquire on WhatsApp
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" strokeWidth={2.2} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
