'use client';

import React from 'react';
import { motion } from 'motion/react';

{/* NEW SECTION */}

const linkItems = [
  "First-Time Buyer's Guide to Austin",
  "Seller's Roadmap: From Listing to Close",
  "Neighborhood Guide to Westlake",
  "Neighborhood Guide to Travis Heights",
  "Relocating to Austin: What You Need to Know",
  "Luxury Home Buying in Austin",
];

const Guides = () => {
  return (
    <section className="py-16 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
          <span>✦</span>
          <span>Example Section — This is a preview of what this section could look like on your site</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Resources</span>
          <h2 className="text-5xl md:text-7xl font-display text-white">
            YOUR AUSTIN REAL ESTATE <span className="italic">PLAYBOOK</span>
          </h2>
        </motion.div>
      </div>

      {/* Pattern A: Full-Width Vertical Columns */}
      <div className="relative h-[50vh] w-full">
        <img src="/images/luxury-interior-2.png" alt="Guides background" className="absolute inset-0 w-full h-full object-cover" />
        <div className={`relative z-10 grid h-full grid-cols-6`}>
          {linkItems.map((item, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-center border-r border-white/30 last:border-r-0 text-white uppercase tracking-[0.2em] text-xs font-light hover:bg-black/30 transition-colors px-4 text-center"
            >
              {item}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Guides;
