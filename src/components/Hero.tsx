import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageCircle, Phone, Check, ArrowRight } from 'lucide-react';
import {
  WHATSAPP_DISPLAY,
  PHONE_TEL,
  buildWhatsAppLink,
} from '@/lib/constants';

const ISSUE_OPTIONS = [
  { id: 'cartridge-refill', label: 'Cartridge Refill', desc: 'Ink or toner refilling' },
  { id: 'printer-jam-error', label: 'Printer Jam / Error', desc: 'Paper jam, error codes' },
  { id: 'laptop-service', label: 'Laptop Service', desc: 'OS install, virus, repair' },
  { id: 'student-stationery', label: 'Student Stationery', desc: 'Notebooks, pens, printouts' },
];

const headlineWords = ['Precision', 'Printer', 'Repairs,', 'Fast', 'Cartridge', 'Refills', '&', 'Everyday', 'Stationery.'];

export default function Hero() {
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);

  const handleSendWhatsApp = () => {
    const issue = ISSUE_OPTIONS.find((o) => o.id === selectedIssue);
    const msg = issue
      ? `Hello Vinaayaka Computers, I need help with: ${issue.label}. Could you please assist me?`
      : 'Hello Vinaayaka Computers, I would like to know more about your services.';
    window.open(buildWhatsAppLink(msg), '_blank');
  };

  return (
    <section id="top" className="relative pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cobalt/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left column */}
          <div className="lg:col-span-7">
            {/* Trust pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2.5 bg-white border border-amber/20 rounded-full pl-2 pr-4 py-1.5 shadow-sm"
            >
              <div className="flex items-center gap-0.5 bg-amber/10 rounded-full px-2 py-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber text-amber" />
                ))}
              </div>
              <span className="font-body text-[13px] font-semibold text-ink">
                4.8 <span className="text-ink-muted font-medium">Rated by 130+ Bengaluru Customers</span>
              </span>
            </motion.div>

            {/* Headline with staggered reveal */}
            <h1 className="mt-6 font-display font-extrabold text-ink tracking-tight text-[34px] leading-[1.1] sm:text-[48px] sm:leading-[1.08] lg:text-[56px] lg:leading-[1.05] text-balance">
              {headlineWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.05, ease: 'easeOut' }}
                  className="inline-block mr-[0.25em]"
                >
                  {word === 'Precision' ? (
                    <span className="text-cobalt">{word}</span>
                  ) : word === 'Fast' ? (
                    <span className="text-amber">{word}</span>
                  ) : (
                    word
                  )}
                </motion.span>
              ))}
            </h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.7 }}
              className="mt-5 font-body text-ink-soft text-[16px] sm:text-[18px] leading-[1.6] max-w-xl"
            >
              On Chikkathogur Main Road, Pragathi Nagar — your neighbourhood expert for
              honest printer repairs, budget-friendly cartridge refills, and everyday
              student & office stationery in Electronic City.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.85 }}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <motion.a
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                href={buildWhatsAppLink('Hello Vinaayaka Computers, I would like to book a repair. Please assist me.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#25D366] hover:bg-[#1ebe57] text-white font-body font-semibold text-[15px] px-6 py-3.5 rounded-xl shadow-lg shadow-[#25D366]/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5" strokeWidth={2.2} />
                Book Repair on WhatsApp
              </motion.a>
              <motion.a
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-ink/5 text-ink font-body font-semibold text-[15px] px-6 py-3.5 rounded-xl border border-ink/15 transition-colors"
              >
                <Phone className="w-5 h-5 text-cobalt" strokeWidth={2.2} />
                Call Now
              </motion.a>
            </motion.div>
          </div>

          {/* Right column — Quick Service Estimator */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="bg-white rounded-2xl border border-ink/10 shadow-xl shadow-ink/5 p-6 sm:p-7"
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
                <span className="font-mono text-[11px] font-medium text-ink-muted uppercase tracking-wider">
                  Quick Estimator
                </span>
              </div>
              <h3 className="font-display font-bold text-ink text-[20px] tracking-tight mt-1">
                What do you need today?
              </h3>
              <p className="font-body text-ink-muted text-[13px] mt-1.5">
                Tap an option — we'll open WhatsApp with your request pre-filled.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5">
                {ISSUE_OPTIONS.map((option) => (
                  <motion.button
                    key={option.id}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedIssue(option.id)}
                    className={`flex items-center justify-between text-left px-4 py-3.5 rounded-xl border transition-all ${
                      selectedIssue === option.id
                        ? 'border-cobalt bg-cobalt/5 ring-1 ring-cobalt/30'
                        : 'border-ink/10 bg-alabaster/50 hover:border-ink/20'
                    }`}
                  >
                    <div>
                      <div className="font-body font-semibold text-ink text-[14px]">
                        {option.label}
                      </div>
                      <div className="font-body text-ink-muted text-[12px] mt-0.5">
                        {option.desc}
                      </div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                      selectedIssue === option.id ? 'border-cobalt bg-cobalt' : 'border-ink/20'
                    }`}>
                      {selectedIssue === option.id && <Check className="w-3 h-3 text-white" strokeWidth={3} />}
                    </div>
                  </motion.button>
                ))}
              </div>

              <motion.button
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSendWhatsApp}
                className="mt-5 w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe57] text-white font-body font-semibold text-[14px] px-5 py-3.5 rounded-xl shadow-md shadow-[#25D366]/15 transition-colors"
              >
                <MessageCircle className="w-4.5 h-4.5" strokeWidth={2.2} />
                {selectedIssue ? 'Send via WhatsApp' : 'Chat with us'}
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
              </motion.button>

              <p className="mt-3 text-center font-mono text-[11px] text-ink-muted">
                Replies usually within minutes · {WHATSAPP_DISPLAY}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
