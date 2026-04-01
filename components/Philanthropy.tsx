'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

{/* NEW SECTION */}

const Philanthropy = () => {
  return (
    <section className="py-32 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img src="/images/community-shot.png" alt="Giving back to Austin" className="w-full h-full object-cover" />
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
            <span className="text-gold uppercase tracking-[0.3em] text-xs block">Community</span>
            <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
              GIVING BACK <span className="italic">TO AUSTIN</span>
            </h2>
            <p className="text-white/60 leading-relaxed font-light">
              A home is more than a transaction — it&apos;s a foundation. Each year, a portion of every closed sale supports the Central Texas Housing Fund, providing down-payment assistance to first-generation Austin homebuyers. Since 2020, the program has helped more than 35 families step into homeownership for the first time.
            </p>
            <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-white hover:text-gold transition-colors">
              Learn About Our Impact <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Philanthropy;
