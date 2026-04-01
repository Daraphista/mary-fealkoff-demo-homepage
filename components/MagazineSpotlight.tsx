'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

{/* NEW SECTION */}

const MagazineSpotlight = () => {
  return (
    <section className="py-32 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 flex justify-center"
          >
            <div className="w-72 aspect-[3/4] bg-gray-700 border border-white/10 flex items-center justify-center">
              <span className="text-white/20 text-sm uppercase tracking-widest text-center px-4">Magazine Cover</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-8"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
              <span>✦</span>
              <span>Example Section — This is a preview of what this section could look like on your site</span>
            </div>
            <span className="text-gold uppercase tracking-[0.3em] text-xs block">Publication</span>
            <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
              THE AUSTIN <span className="italic">EDIT</span>
            </h2>
            <p className="text-white/60 leading-relaxed font-light">
              A curated quarterly look at the luxury market, the lifestyle, and the homes defining Austin&apos;s most coveted addresses. Each issue features exclusive property previews, design trends, and conversations with the people shaping the neighborhoods we serve.
            </p>
            <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-white hover:text-gold transition-colors">
              Read the Latest Issue <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MagazineSpotlight;
