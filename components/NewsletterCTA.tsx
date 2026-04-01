'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Send } from 'lucide-react';

{/* NEW SECTION */}

const NewsletterCTA = () => {
  return (
    <section className="py-32 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-6"
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs block">Stay Informed</span>
            <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
              STAY AHEAD OF <span className="italic">THE AUSTIN MARKET</span>
            </h2>
            <p className="text-white/60 leading-relaxed font-light">
              Get curated market updates, new listing alerts, and neighborhood insights delivered directly to your inbox.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">First Name</label>
                  <input
                    type="text"
                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-gold outline-none transition-colors"
                    placeholder="Jane"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Email Address</label>
                  <input
                    type="email"
                    className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-gold outline-none transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <p className="text-[10px] uppercase tracking-widest text-white/40">I&apos;m interested in:</p>
                {[
                  "I'm interested in buying",
                  "I'm interested in selling",
                  "I'd like market reports only"
                ].map((label) => (
                  <label key={label} className="flex items-center gap-4 cursor-pointer group">
                    <div className="w-4 h-4 border border-white/20 group-hover:border-gold transition-colors flex items-center justify-center flex-shrink-0">
                      <input type="checkbox" className="sr-only" />
                    </div>
                    <span className="text-white/60 text-xs uppercase tracking-widest group-hover:text-white transition-colors">{label}</span>
                  </label>
                ))}
              </div>

              <div className="pt-6">
                <button className="w-full bg-gold hover:bg-white text-luxury-black py-6 text-xs uppercase tracking-[0.3em] font-bold transition-all duration-500 flex items-center justify-center gap-4">
                  Subscribe <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default NewsletterCTA;
