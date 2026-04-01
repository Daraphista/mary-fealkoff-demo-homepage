'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Quote, ArrowRight } from 'lucide-react';

const testimonials = [
  {
    name: '[Client name withheld]',
    role: 'Home Buyer, Austin TX',
    text: "Our experience working with Mary Fealkoff to secure our dream home was exceptional. From day one, Mary's deep understanding of the market and unwavering dedication stood out. She took the time to grasp our preferences and needs, guiding us through a variety of properties with patience and expertise. Her negotiation skills proved invaluable — and her personal touch made the whole process enjoyable."
  },
  {
    name: '[Client name withheld]',
    role: 'Out-of-State Home Seller',
    text: "Living out of state while selling our home could have been a challenge, but Mary went above and beyond to ensure everything was flawless. She managed the estate sale, coordinated meetings with contractors, and ultimately secured top dollar for our house. Mary's dedication and expertise truly made this process seamless."
  },
  {
    name: '[Client name withheld]',
    role: 'Home Seller, Austin TX',
    text: "When we decided to sell our home, we knew Mary needed to be our first call. Her expertise in marketing is unsurpassed. She went through our home and gave us the tips needed to get top dollar — from staging to photography to impressive marketing on social media. Mary truly cares about her clients."
  },
  {
    name: '[Client name withheld]',
    role: 'Home Buyer, Austin TX',
    text: "Working with Mary had a materially positive impact on our home search process. She helped us save money, get into a house more quickly, and made the process far more comfortable. My wife and I were surprised at how rapidly Mary was able to understand our taste profiles — and match them to homes that would actually work for us."
  }
];

const Testimonials = () => {
  return (
    <section className="py-32 bg-luxury-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Client Success</span>
            <h2 className="text-5xl md:text-7xl font-display text-white mb-6">
              WHAT CLIENTS <span className="italic text-gold">SAY</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="p-12 border border-white/10 bg-white/5 relative group hover:bg-white/10 transition-all duration-500"
            >
              <Quote className="text-gold/20 absolute top-8 right-8 group-hover:text-gold transition-colors duration-500" size={60} strokeWidth={1} />
              <div className="space-y-8 relative z-10">
                <p className="text-white/70 leading-relaxed italic font-light text-lg">
                  &quot;{t.text}&quot;
                </p>
                <div className="space-y-1">
                  <h4 className="text-white font-display text-xl">{t.name}</h4>
                  <p className="text-gold text-[10px] uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-white hover:text-gold transition-colors mx-auto">
            Read More Reviews <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
