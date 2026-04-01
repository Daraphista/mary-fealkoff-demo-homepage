'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  Home,
  TrendingUp,
  Search,
  Globe,
  ShieldCheck,
  BookOpen,
  MapPin,
  Users,
  ArrowRight
} from 'lucide-react';

const services = [
  { name: 'Buy a Home in Austin', icon: Home, href: '/buy' },
  { name: 'Sell Your Property', icon: TrendingUp, href: '/sell' },
  { name: 'Luxury Home Search', icon: Search, href: '/listings' },
  { name: 'Relocation to Austin', icon: Globe, href: '/relocation' },
  { name: 'Investment Properties', icon: ShieldCheck, href: '/invest' },
  { name: 'Request a Home Valuation', icon: BookOpen, href: '/valuation' },
  { name: 'View Active Listings', icon: MapPin, href: '/listings' },
  { name: 'Schedule a Consultation', icon: Users, href: '/contact' },
];

const OffersServices = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-20">
          <div className="lg:w-1/3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="sticky top-32"
            >
              <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Bespoke Services</span>
              <h2 className="text-5xl md:text-7xl font-display text-luxury-dark mb-8 leading-tight">
                HOW MARY <br /> <span className="italic">CAN HELP</span>
              </h2>
              <p className="text-luxury-dark/60 leading-relaxed mb-10">
                Whether you&apos;re buying, selling, or relocating — every transaction gets Mary&apos;s full attention.
              </p>
              <div className="w-20 h-[1px] bg-gold" />
            </motion.div>
          </div>

          <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <motion.a
                key={service.name}
                href={service.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 border border-luxury-dark/5 hover:border-gold transition-all duration-500 flex flex-col justify-between aspect-square md:aspect-auto md:h-64 bg-luxury-dark/5"
              >
                <service.icon className="text-luxury-dark/20 group-hover:text-gold transition-colors duration-500" size={40} strokeWidth={1} />
                <div className="space-y-4">
                  <h3 className="text-xl font-display text-luxury-dark group-hover:text-gold transition-colors duration-500">{service.name}</h3>
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-luxury-dark/40 group-hover:text-luxury-dark transition-colors duration-500">
                    Explore <ArrowRight size={12} className="group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OffersServices;
