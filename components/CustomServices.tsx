'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

{/* NEW SECTION */}

const CustomServices = () => {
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
            <span className="text-gold uppercase tracking-[0.3em] text-xs block">Concierge Service</span>
            <h2 className="text-5xl md:text-7xl font-display text-luxury-dark leading-tight">
              RELOCATION <span className="italic">CONCIERGE</span>
            </h2>
            <p className="text-luxury-dark/60 leading-relaxed font-light">
              Moving to Austin is more than finding the right home. A full relocation concierge handles everything from neighborhood matching and school research to connecting you with trusted contractors, movers, and service providers — so you arrive settled, not scrambling.
            </p>
            <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-luxury-dark hover:text-gold transition-colors">
              Start Your Relocation <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img src="/images/luxury-exterior-8.png" alt="Relocation services" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CustomServices;
