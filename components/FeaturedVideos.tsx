'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play } from 'lucide-react';

{/* NEW SECTION */}

const videoThumbnails = [
  { label: 'Episode 25202', image: '/images/luxury-interior.png' },
  { label: 'Episode 26286', image: '/images/luxury-interior-2.png' },
];

const FeaturedVideos = () => {
  return (
    <section className="py-32 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 space-y-8"
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs block">On The American Dream TV</span>
            <h2 className="text-5xl md:text-7xl font-display text-white leading-tight">
              MARY ON <span className="italic">THE AMERICAN DREAM TV</span>
            </h2>
            <p className="text-white/60 leading-relaxed font-light">
              Mary is a featured host on The American Dream TV — an Emmy-nominated national series showcasing top-producing real estate professionals as the authentic voice of their markets. Watch her episodes to see Austin&apos;s neighborhoods, lifestyle, and market through the eyes of one of its most experienced agents.
            </p>
            <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-white hover:text-gold transition-colors">
              Watch the Episodes <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </button>
          </motion.div>

          <div className="lg:w-1/2 grid grid-cols-1 gap-6">
            {videoThumbnails.map((video, n) => (
              <motion.div
                key={n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: n * 0.2 }}
                className="group relative aspect-video overflow-hidden cursor-pointer"
              >
                <img
                  src={video.image}
                  alt={video.label}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-luxury-black/40 group-hover:bg-luxury-black/20 transition-colors duration-500 flex items-center justify-center">
                  <div className="w-16 h-16 border border-white/30 group-hover:border-gold rounded-full flex items-center justify-center transition-colors duration-500">
                    <Play className="text-white group-hover:text-gold transition-colors duration-500" size={24} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedVideos;
