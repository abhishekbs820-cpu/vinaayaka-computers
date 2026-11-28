import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Phone, Send, Check, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import {
  SHOP_ADDRESS,
  PHONE_TEL,
  PHONE_DISPLAY,
  HOURS,
  SERVICES,
  getOpenStatus,
  buildWhatsAppLink,
} from '@/lib/constants';

export default function Location() {
  const [form, setForm] = useState<{ name: string; phone: string; service: string; message: string }>({
    name: '',
    phone: '',
    service: SERVICES[0].label,
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const openStatus = getOpenStatus();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setStatus('loading');
    const { error } = await supabase.from('callback_requests').insert({
      name: form.name.trim(),
      phone: form.phone.trim(),
      service_needed: form.service,
      message: form.message.trim() || null,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('success');
    setForm({ name: '', phone: '', service: SERVICES[0].label, message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section id="location" className="py-20 md:py-28 bg-ink/[0.03]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-mono text-[12px] font-semibold text-cobalt uppercase tracking-wider">
            Visit Us
          </span>
          <h2 className="mt-3 font-display font-bold text-ink text-[30px] sm:text-[40px] tracking-tight leading-[1.1] text-balance">
            Find us in Pragathi Nagar,
            <span className="text-ink-muted"> Electronic City.</span>
          </h2>
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-2 gap-6">
          {/* Map + info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {/* Open/Closed status */}
            <div className={`rounded-2xl border p-5 flex items-center gap-4 ${
              openStatus.open ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
            }`}>
              <div className={`w-3 h-3 rounded-full ${openStatus.open ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
              <div>
                <div className={`font-display font-bold text-[16px] ${openStatus.open ? 'text-green-800' : 'text-red-800'}`}>
                  {openStatus.open ? 'Open Now' : 'Closed Now'}
                </div>
                <div className={`font-body text-[13px] ${openStatus.open ? 'text-green-700' : 'text-red-700'}`}>
                  {openStatus.nextChange}
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-2xl overflow-hidden border border-ink/10 shadow-sm h-[280px]">
              <iframe
                src="https://www.google.com/maps?q=Vinaayaka+Computers+Pragathi+Nagar+Electronic+City+Bengaluru&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Vinaayaka Computers Location"
              />
            </div>

            {/* Address & hours */}
            <div className="bg-white rounded-2xl border border-ink/10 p-6 shadow-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-cobalt flex-shrink-0 mt-0.5" strokeWidth={2} />
                <div>
                  <div className="font-body font-semibold text-ink text-[14px]">Address</div>
                  <p className="font-body text-ink-soft text-[13.5px] leading-[1.6] mt-1">
                    {SHOP_ADDRESS}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-ink/8">
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-cobalt flex-shrink-0 mt-0.5" strokeWidth={2} />
                  <div className="flex-1">
                    <div className="font-body font-semibold text-ink text-[14px] mb-2">Hours</div>
                    {HOURS.map((h) => (
                      <div key={h.day} className="flex justify-between items-center py-1">
                        <span className="font-body text-ink-soft text-[13px]">{h.day}</span>
                        <span className="font-mono text-[12px] text-ink font-medium">{h.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-ink/8">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-center gap-3 group"
                >
                  <Phone className="w-5 h-5 text-cobalt flex-shrink-0" strokeWidth={2} />
                  <div>
                    <div className="font-body font-semibold text-ink text-[14px]">Call us</div>
                    <span className="font-mono text-[13px] text-cobalt group-hover:underline">{PHONE_DISPLAY}</span>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Callback form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl border border-ink/10 p-7 sm:p-8 shadow-sm"
          >
            <h3 className="font-display font-bold text-ink text-[22px] tracking-tight">
              Request a Callback
            </h3>
            <p className="font-body text-ink-muted text-[13.5px] mt-1.5">
              Leave your details and we'll call you back — usually within minutes.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="font-body font-medium text-ink text-[13px] block mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Rajesh Kumar"
                  className="w-full bg-alabaster border border-ink/15 rounded-xl px-4 py-3 font-body text-[14px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:ring-2 focus:ring-cobalt/30 focus:border-cobalt transition-all"
                />
              </div>

              <div>
                <label className="font-body font-medium text-ink text-[13px] block mb-1.5">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="e.g. 98801 17099"
                  className="w-full bg-alabaster border border-ink/15 rounded-xl px-4 py-3 font-mono text-[14px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:ring-2 focus:ring-cobalt/30 focus:border-cobalt transition-all"
                />
              </div>

              <div>
                <label className="font-body font-medium text-ink text-[13px] block mb-1.5">
                  Service Needed
                </label>
                <select
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full bg-alabaster border border-ink/15 rounded-xl px-4 py-3 font-body text-[14px] text-ink focus:outline-none focus:ring-2 focus:ring-cobalt/30 focus:border-cobalt transition-all"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.label}>{s.label}</option>
                  ))}
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="font-body font-medium text-ink text-[13px] block mb-1.5">
                  Message <span className="text-ink-muted font-normal">(optional)</span>
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={3}
                  placeholder="Tell us what's going on with your printer, laptop, etc."
                  className="w-full bg-alabaster border border-ink/15 rounded-xl px-4 py-3 font-body text-[14px] text-ink placeholder:text-ink-muted/50 focus:outline-none focus:ring-2 focus:ring-cobalt/30 focus:border-cobalt transition-all resize-none"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-2 bg-cobalt hover:bg-cobalt-dark text-white font-body font-semibold text-[15px] px-6 py-3.5 rounded-xl shadow-md shadow-cobalt/20 transition-colors disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4.5 h-4.5" strokeWidth={2.2} />
                    Request Callback
                  </>
                )}
              </motion.button>
            </form>

            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2.5 bg-green-50 border border-green-200 rounded-xl px-4 py-3"
                >
                  <Check className="w-5 h-5 text-green-600" strokeWidth={2.2} />
                  <span className="font-body text-green-800 text-[13.5px] font-medium">
                    Request received! We'll call you back shortly.
                  </span>
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex items-center gap-2.5 bg-red-50 border border-red-200 rounded-xl px-4 py-3"
                >
                  <span className="font-body text-red-800 text-[13.5px] font-medium">
                    Something went wrong. Please call us directly at {PHONE_DISPLAY}.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-5 pt-5 border-t border-ink/8">
              <p className="font-body text-ink-muted text-[12.5px] text-center">
                Prefer to chat?{' '}
                <a
                  href={buildWhatsAppLink('Hello Vinaayaka Computers, I would like to request a callback.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cobalt font-semibold hover:underline"
                >
                  Message us on WhatsApp
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
