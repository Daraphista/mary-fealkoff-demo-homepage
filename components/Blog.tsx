'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

{/* NEW SECTION */}

const blogPlaceholders = [
  { tag: 'Market Update', title: 'Austin Luxury Market Q1 2025 Report', date: 'March 2025', image: '/images/luxury-exterior-5.jpg' },
  { tag: 'Neighborhood Guide', title: 'Why Westlake Remains the Gold Standard', date: 'February 2025', image: '/images/luxury-exterior-6.png' },
  { tag: 'Seller Strategy', title: 'How to Price Your Home Right the First Time', date: 'January 2025', image: '/images/luxury-exterior-7.png' },
];

const Blog = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800 mb-6">
              <span>✦</span>
              <span>Example Section — This is a preview of what this section could look like on your site</span>
            </div>
            <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Market Intelligence</span>
            <h2 className="text-5xl md:text-7xl font-display text-luxury-dark leading-none">
              MARKET <span className="italic">INSIGHTS</span>
            </h2>
            <p className="text-luxury-dark/50 mt-6 max-w-xl leading-relaxed font-light">
              Austin market trends, neighborhood deep-dives, and buying and selling strategy — straight from the source.
            </p>
          </motion.div>
          <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-luxury-dark hover:text-gold transition-colors mb-4">
            Visit the Blog <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {blogPlaceholders.map((post, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="aspect-video overflow-hidden mb-6">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <span className="text-gold text-[10px] uppercase tracking-widest">{post.tag}</span>
                  <span className="text-luxury-dark/30 text-[10px]">·</span>
                  <span className="text-luxury-dark/40 text-[10px] uppercase tracking-widest">{post.date}</span>
                </div>
                <h3 className="text-xl font-display text-luxury-dark group-hover:text-gold transition-colors duration-500">{post.title}</h3>
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-luxury-dark/40 group-hover:text-luxury-dark transition-colors duration-500">
                  Read More <ArrowRight size={12} className="group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
