'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/luxury-exterior.webp"
          alt="Austin luxury real estate"
          className="w-full h-full object-cover scale-105 animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-luxury-black/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-gold uppercase tracking-[0.5em] text-sm mb-6 block">Berkshire Hathaway HomeServices Texas Realty</span>
          <h1 className="text-white text-6xl md:text-9xl font-display leading-tight mb-4">
            AUSTIN&apos;S LUXURY <br />
            <span className="italic">MARKET</span>
          </h1>
          <p className="text-white/70 text-base md:text-lg tracking-widest uppercase mb-8">
            Top 1% Nationwide. 38 Years of Results.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-center mt-12">
            <button className="group border border-white/30 hover:border-gold px-10 py-4 text-white text-xs uppercase tracking-widest transition-all duration-500 flex items-center gap-3 bg-white/5 backdrop-blur-sm">
              About Mary <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="group border border-white/30 hover:border-gold px-10 py-4 text-white text-xs uppercase tracking-widest transition-all duration-500 flex items-center gap-3 bg-white/5 backdrop-blur-sm">
              Explore Communities <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="group bg-gold hover:bg-white px-10 py-4 text-luxury-black text-xs uppercase tracking-widest transition-all duration-500 flex items-center gap-3">
              View Active Listings <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-white/50 to-transparent" />
        <span className="text-white/30 text-[10px] uppercase tracking-widest vertical-rl">Scroll</span>
      </motion.div>
    </section>
  );
};

export default Hero;
