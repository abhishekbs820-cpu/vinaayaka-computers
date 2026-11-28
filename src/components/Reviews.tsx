import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Rajesh Kumar',
    initial: 'R',
    text: 'Thyagaraju is very polite and honest. My HP printer had a paper jam issue that two other shops couldn\'t fix. He diagnosed it in 10 minutes and charged very fairly. Highly recommend!',
    service: 'Printer Repair',
    color: 'cobalt',
  },
  {
    name: 'Priya Sharma',
    initial: 'P',
    text: 'I get all my cartridge refills here. The quality is excellent — smudge-free prints every time. Turnaround is super quick and the prices are much better than buying new cartridges.',
    service: 'Cartridge Refill',
    color: 'amber',
  },
  {
    name: 'Mohammed Faisal',
    initial: 'M',
    text: 'Called him for a doorstep laptop service in Electronic City. He came the same day, installed Windows, and recovered my data. Very transparent pricing and genuine person. 5 stars!',
    service: 'Laptop Service',
    color: 'cobalt',
  },
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header with rating */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="font-mono text-[12px] font-semibold text-cobalt uppercase tracking-wider">
              Customer Reviews
            </span>
            <h2 className="mt-3 font-display font-bold text-ink text-[30px] sm:text-[40px] tracking-tight leading-[1.1] text-balance">
              Don't take our word for it —
              <span className="text-ink-muted"> hear from the neighbourhood.</span>
            </h2>
          </motion.div>

          {/* Google Rating badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-center gap-4 bg-white rounded-2xl border border-ink/10 px-6 py-4 shadow-sm"
          >
            <div className="flex flex-col items-center">
              <div className="font-display font-extrabold text-ink text-[32px] leading-none">
                4.8
              </div>
              <div className="flex items-center gap-0.5 mt-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3.5 h-3.5 ${i < 4 ? 'fill-amber text-amber' : 'fill-amber/30 text-amber/30'}`} />
                ))}
              </div>
            </div>
            <div className="w-px h-12 bg-ink/10" />
            <div>
              <div className="font-body font-semibold text-ink text-[14px]">Google Reviews</div>
              <div className="font-mono text-[12px] text-ink-muted mt-0.5">130+ ratings</div>
            </div>
          </motion.div>
        </div>

        {/* Review cards */}
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl border border-ink/10 p-7 shadow-sm hover:shadow-lg hover:shadow-ink/5 transition-shadow flex flex-col"
            >
              <Quote className="w-8 h-8 text-ink/10 -ml-1" strokeWidth={1.5} />

              <div className="flex items-center gap-0.5 mt-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber text-amber" />
                ))}
              </div>

              <p className="mt-4 font-body text-ink-soft text-[14.5px] leading-[1.7] flex-grow">
                "{review.text}"
              </p>

              <div className="mt-6 flex items-center gap-3 pt-5 border-t border-ink/8">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white text-[15px] ${
                  review.color === 'cobalt' ? 'bg-cobalt' : 'bg-amber'
                }`}>
                  {review.initial}
                </div>
                <div>
                  <div className="font-body font-semibold text-ink text-[14px]">
                    {review.name}
                  </div>
                  <div className="font-mono text-[11px] text-ink-muted mt-0.5">
                    {review.service}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
