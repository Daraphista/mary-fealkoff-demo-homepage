'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const listings = [
  {
    id: 1,
    price: '$[Price]',
    address: '[Address], Austin, TX',
    specs: '4 BD | 3.5 BA | 3,800 SQFT',
    image: '/images/luxury-exterior-2.webp',
    tag: 'Active Listing'
  },
  {
    id: 2,
    price: '$[Price]',
    address: '[Address], Austin, TX',
    specs: '5 BD | 4 BA | 4,500 SQFT',
    image: '/images/luxury-exterior-3.jpg',
    tag: 'Recently Sold'
  },
  {
    id: 3,
    price: '$[Price]',
    address: '[Address], Austin, TX',
    specs: '6 BD | 5 BA | 6,200 SQFT',
    image: '/images/luxury-exterior-4.webp',
    tag: 'Open House'
  }
];

const Listings = () => {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Austin&apos;s Most Sought-After Properties, Curated for Discerning Buyers</span>
            <h2 className="text-6xl md:text-8xl font-display text-luxury-dark leading-none">
              CURRENT <br /> <span className="italic ml-12">LISTINGS</span>
            </h2>
          </motion.div>

          <motion.a
            href="/listings"
            className="group flex items-center gap-4 text-xs uppercase tracking-widest text-luxury-dark hover:text-gold transition-colors mb-4"
            whileHover={{ x: 10 }}
          >
            View All Listings <ArrowUpRight size={20} className="text-gold" />
          </motion.a>
        </div>

        <div className="asymmetric-grid">
          {listings.map((listing, index) => (
            <motion.div
              key={listing.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="listing-card group cursor-pointer relative"
            >
              <div className="aspect-[4/5] overflow-hidden relative">
                <img
                  src={listing.image}
                  alt={listing.address}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute top-6 left-6 bg-luxury-black/80 backdrop-blur-sm text-white text-[10px] uppercase tracking-widest px-4 py-2">
                  {listing.tag}
                </div>

                {/* Hover Specs */}
                <div className="absolute inset-0 bg-luxury-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  <div className="text-center text-white space-y-4 translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-sm tracking-[0.2em]">{listing.specs}</p>
                    <div className="w-12 h-[1px] bg-gold mx-auto" />
                    <span className="text-[10px] uppercase tracking-[0.3em]">View Details</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-2">
                <h3 className="text-3xl font-display text-luxury-dark">{listing.price}</h3>
                <p className="text-luxury-dark/50 text-sm tracking-wide uppercase">{listing.address}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Listings;
