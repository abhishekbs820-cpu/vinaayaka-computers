import { motion } from 'framer-motion';
import { Wrench, ShieldCheck, IndianRupee, Home } from 'lucide-react';

const TRAITS = [
  {
    icon: Wrench,
    title: 'Honest Diagnostics',
    desc: 'We tell you exactly what\'s wrong — no unnecessary repairs, no hidden costs. If it can be fixed, we fix it.',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine Parts',
    desc: 'Only authentic spare parts and quality ink. Your printer gets the same care we\'d give our own.',
  },
  {
    icon: IndianRupee,
    title: 'Transparent Pricing',
    desc: 'Fair, upfront quotes before any work begins. You approve the cost before we start — no surprises.',
  },
  {
    icon: Home,
    title: 'Doorstep Service',
    desc: 'Can\'t bring it in? Our technician visits homes and offices across Pragathi Nagar & Electronic City.',
  },
];

export default function About() {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-ink/[0.03]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left — Owner spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <div className="bg-ink rounded-2xl p-8 sm:p-10 relative overflow-hidden">
              {/* Decorative */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-cobalt/15 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber/10 rounded-full blur-3xl" />

              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-lg border border-white/10 aspect-[5/4]">
                  <img
                    src="/images/vinaayaka-computers-shop-pragathi-nagar.png"
                    alt="Vinaayaka Computers storefront and signboard on Chikkathogur Main Road, Pragathi Nagar, Bengaluru"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber/15 border border-amber/20 px-3 py-2">
                  <Home className="w-3.5 h-3.5 text-amber-light" />
                  <span className="font-body font-medium text-white text-[11px] leading-[1.3]">Visit Our Store on Chikkathogur Main Rd, Pragathi Nagar</span>
                </div>

                <span className="mt-7 block font-mono text-[11px] font-semibold text-amber-light uppercase tracking-wider">
                  The Craftsman
                </span>

                {/* Avatar */}
                <div className="mt-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-cobalt to-cobalt-dark flex items-center justify-center shadow-lg">
                  <span className="font-display font-bold text-white text-[28px]">T</span>
                </div>

                <h3 className="mt-5 font-display font-bold text-white text-[26px] tracking-tight">
                  Thyagaraju
                </h3>
                <p className="font-body text-ink-muted/80 text-[14px] mt-1">
                  Owner & Lead Technician
                </p>

                <p className="mt-5 font-body text-white/80 text-[15px] leading-[1.7]">
                  For years, Thyagaraju has been the go-to tech for families and
                  businesses across Pragathi Nagar. What started as a small repair
                  bench has grown into a trusted neighbourhood landmark — built on
                  one simple principle: treat every printer like it's your own.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <div className="bg-white/10 rounded-lg px-4 py-2.5">
                    <div className="font-mono text-[20px] font-semibold text-white">4.8★</div>
                    <div className="font-body text-[11px] text-white/60 mt-0.5">Google Rating</div>
                  </div>
                  <div className="bg-white/10 rounded-lg px-4 py-2.5">
                    <div className="font-mono text-[20px] font-semibold text-white">130+</div>
                    <div className="font-body text-[11px] text-white/60 mt-0.5">Happy Reviews</div>
                  </div>
                  <div className="bg-white/10 rounded-lg px-4 py-2.5">
                    <div className="font-mono text-[20px] font-semibold text-white">5+ yrs</div>
                    <div className="font-body text-[11px] text-white/60 mt-0.5">In Pragathi Nagar</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Why choose us */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="font-mono text-[12px] font-semibold text-cobalt uppercase tracking-wider">
                Why Choose Us
              </span>
              <h2 className="mt-3 font-display font-bold text-ink text-[30px] sm:text-[40px] tracking-tight leading-[1.1] text-balance">
                Trusted by the neighbourhood,
                <span className="text-ink-muted"> one repair at a time.</span>
              </h2>
            </motion.div>

            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              {TRAITS.map((trait, i) => {
                const Icon = trait.icon;
                return (
                  <motion.div
                    key={trait.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    whileHover={{ y: -4 }}
                    className="bg-white rounded-xl border border-ink/10 p-6 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cobalt/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-cobalt" strokeWidth={2} />
                    </div>
                    <h4 className="mt-4 font-display font-bold text-ink text-[16px] tracking-tight">
                      {trait.title}
                    </h4>
                    <p className="mt-1.5 font-body text-ink-soft text-[13.5px] leading-[1.6]">
                      {trait.desc}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
