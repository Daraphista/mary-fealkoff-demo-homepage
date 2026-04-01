'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

{/* NEW SECTION */}

const AppSpotlight = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
              <span>✦</span>
              <span>Example Section — This is a preview of what this section could look like on your site</span>
            </div>
            <span className="text-gold uppercase tracking-[0.3em] text-xs block">Mobile App</span>
            <h2 className="text-5xl md:text-7xl font-display text-luxury-dark leading-tight">
              AHEAD OF <span className="italic">THE MARKET</span>
            </h2>
            <p className="text-luxury-dark/60 leading-relaxed font-light">
              Search active listings, schedule private showings, and get instant price-drop alerts — all from your phone. The Austin Home Finder app connects you directly to live MLS data with neighborhood insights and real-time market updates you won&apos;t find on the big portals.
            </p>
            <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-luxury-dark hover:text-gold transition-colors">
              Download on the App Store <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 flex justify-center"
          >
            <div className="w-64 aspect-[9/16] bg-gray-200 border border-luxury-dark/10 flex items-center justify-center">
              <span className="text-gray-400 text-sm uppercase tracking-widest text-center px-4">App Screenshot</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppSpotlight;
