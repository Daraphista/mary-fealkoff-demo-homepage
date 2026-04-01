'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const platforms = [
  { platform: 'Instagram', handle: '@maryfealkoffatx', followers: '630 followers' },
  { platform: 'Facebook', handle: 'Mary Fealkoff ATX', followers: '26 likes' },
  { platform: 'X', handle: '@MaryFealkoff', followers: null },
  { platform: 'LinkedIn', handle: 'Mary Fealkoff', followers: null },
];

const socialImages = [
  '/images/luxury-interior.png',
  '/images/luxury-interior-2.png',
  '/images/luxury-interior-3.png',
  '/images/luxury-interior-4.png',
  '/images/luxury-interior-5.png',
  '/images/luxury-exterior.webp',
];

const SocialMedia = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-center mb-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800">
                <span>✦</span>
                <span>Example Section — This is a preview of what this section could look like on your site</span>
              </div>
            </div>
            <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Stay Connected</span>
            <h2 className="text-5xl md:text-7xl font-display text-luxury-dark mb-6">
              FOLLOW THE <span className="italic">JOURNEY</span>
            </h2>
            <div className="flex justify-center gap-8 mt-10">
              {platforms.map((p) => p.followers && (
                <div key={p.platform} className="text-center">
                  <span className="text-2xl font-display text-luxury-dark">{p.followers.split(' ')[0]}</span>
                  <p className="text-[10px] uppercase tracking-widest text-luxury-dark/40">{p.platform} {p.followers.includes('likes') ? 'Likes' : 'Followers'}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {socialImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="aspect-square relative group overflow-hidden cursor-pointer"
            >
              <img
                src={img}
                alt="Social feed"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gold/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <Instagram className="text-white" size={32} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex justify-center gap-10">
          <Instagram className="text-luxury-dark/30 hover:text-gold cursor-pointer transition-colors" size={24} />
          <Facebook className="text-luxury-dark/30 hover:text-gold cursor-pointer transition-colors" size={24} />
          <Twitter className="text-luxury-dark/30 hover:text-gold cursor-pointer transition-colors" size={24} />
          <Linkedin className="text-luxury-dark/30 hover:text-gold cursor-pointer transition-colors" size={24} />
        </div>
      </div>
    </section>
  );
};

export default SocialMedia;
