'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

{/* NEW SECTION */}

const mediaCards = [
  {
    publication: 'The American Dream TV',
    image: '/images/luxury-interior-3.png',
    description: "Featured host on the Emmy-nominated national real estate and lifestyle series, spotlighting Austin communities, culture, and the people shaping its market."
  },
  {
    publication: 'The American Dream TV — Episode 25202',
    image: '/images/luxury-interior-4.png',
    description: "Mary co-hosted a Texas edition exploring local neighborhoods, lifestyle, and real estate opportunity across the Austin metro."
  },
  {
    publication: 'The American Dream TV — Episode 26286',
    image: '/images/luxury-interior-5.png',
    description: "Returned as a featured host to share market expertise and local insight with a national audience of home buyers and sellers."
  }
];

const PressMedia = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Press &amp; Media</span>
            <h2 className="text-5xl md:text-7xl font-display text-luxury-dark leading-none">
              AS SEEN <span className="italic">ON</span>
            </h2>
          </motion.div>
          <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-luxury-dark hover:text-gold transition-colors mb-4">
            Watch the Episodes <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {mediaCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group border border-luxury-dark/10 hover:border-gold transition-all duration-500 p-12 flex flex-col gap-8 bg-luxury-dark/5"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={card.image}
                  alt={card.publication}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-display text-luxury-dark group-hover:text-gold transition-colors duration-500">{card.publication}</h3>
                <p className="text-luxury-dark/60 leading-relaxed font-light text-sm">{card.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressMedia;
