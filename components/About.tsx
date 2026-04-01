'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Award } from 'lucide-react';

const About = () => {
  const accoladesBannerItems = [
    "Chairman's Circle Diamond Award",
    "Top 1% Nationwide — Berkshire Hathaway HomeServices",
    "38+ Years of Market Experience",
    "As Seen on The American Dream TV",
    "UCLA Alumni",
  ];

  return (
    <section className="relative py-32 bg-luxury-black overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
        <span className="text-[40vw] font-display text-white select-none">MF</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          {/* Headshot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-[3/4] overflow-hidden border border-white/10 p-4 bg-gray-800 flex items-center justify-center">
              <span className="text-white/20 text-sm uppercase tracking-widest">Agent Headshot</span>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gold/10 backdrop-blur-xl border border-gold/20 flex flex-col items-center justify-center text-center p-4">
              <Award className="text-gold mb-2" size={32} />
              <span className="text-white text-[10px] uppercase tracking-widest font-bold">Chairman&apos;s Circle</span>
              <span className="text-white/50 text-[8px] uppercase tracking-widest mt-1">Diamond Award</span>
            </div>
          </motion.div>

          {/* Content */}
          <div className="lg:w-1/2 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">
                Consistently Ranked Top 1% of Berkshire Hathaway Agents Nationwide
              </span>
              <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
                MARY FEALKOFF
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="space-y-6 text-white/70 leading-relaxed font-light"
            >
              <p>
                Mary Fealkoff has been one of Austin&apos;s most trusted real estate professionals since 1987 — a career spanning four decades and two major markets. Licensed first in California, she built a loyal client base across the greater Los Angeles area before relocating to Austin, where she has established herself as one of the city&apos;s premier luxury agents.
              </p>
              <p>
                She holds multiple Chairman&apos;s Circle Awards, including the Chairman&apos;s Circle Diamond — Berkshire Hathaway HomeServices&apos; highest sales honor. Known for her direct approach, honest counsel, and command of market trends, Mary works with buyers, sellers, and investors across Austin&apos;s most desirable neighborhoods. She pairs proven negotiation strategy with today&apos;s most effective marketing tools to deliver results her clients can count on.
              </p>

              <div className="pt-8 flex flex-wrap gap-10">
                <div className="space-y-2">
                  <span className="text-gold text-3xl font-display">1987</span>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Licensed Since</p>
                </div>
                <div className="space-y-2">
                  <span className="text-gold text-3xl font-display">Top 1%</span>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Nationwide Ranking</p>
                </div>
                <div className="space-y-2">
                  <span className="text-gold text-3xl font-display">38+</span>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Years of Experience</p>
                </div>
              </div>

              <div className="pt-10">
                <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-white hover:text-gold transition-colors">
                  Read Mary&apos;s Full Story <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Accolades Scrolling Banner */}
        <div className="mt-40 border-t border-white/10 pt-20 overflow-hidden">
          <div className="flex gap-20 animate-marquee whitespace-nowrap">
            {[...accoladesBannerItems, ...accoladesBannerItems].map((item, i) => (
              <span key={i} className="text-white/20 text-4xl font-display uppercase tracking-[0.2em]">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
