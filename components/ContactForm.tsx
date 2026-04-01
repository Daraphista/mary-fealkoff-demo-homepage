'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Send, MapPin } from 'lucide-react';

const ContactForm = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-luxury-black overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0 opacity-30">
        <img
          src="/images/luxury-interior.png"
          alt="Contact background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full py-32">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2 space-y-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-24 h-24 bg-gold rounded-full flex items-center justify-center mb-10">
                <span className="text-luxury-black font-display font-bold text-4xl">MF</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-display text-white leading-none mb-8">
                LET&apos;S <br /> <span className="italic text-gold">TALK</span>
              </h2>
              <p className="text-white/60 text-lg max-w-md leading-relaxed">
                Whether you&apos;re ready to list, searching for your next home, or just want a straight read on the Austin market — Mary is a direct message away.
              </p>
            </motion.div>

            <div className="space-y-6">
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-12 h-12 border border-white/10 flex items-center justify-center group-hover:border-gold transition-colors">
                  <MapPin className="text-gold" size={20} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/40">Office</p>
                  <p className="text-white text-xl font-display">3303 Northland Drive, Suite 100</p>
                  <p className="text-white/60 text-sm">Austin, TX 78731</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 w-full bg-white/5 backdrop-blur-xl p-12 border border-white/10"
          >
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Full Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-gold outline-none transition-colors" placeholder="Jane Smith" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40">Phone Number</label>
                  <input type="tel" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-gold outline-none transition-colors" placeholder="+1 (555) 000-0000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40">Email Address</label>
                <input type="email" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-gold outline-none transition-colors" placeholder="jane@example.com" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40">Message</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-gold outline-none transition-colors resize-none" placeholder="How can Mary help you?" />
              </div>

              <div className="pt-6">
                <button className="w-full bg-gold hover:bg-white text-luxury-black py-6 text-xs uppercase tracking-[0.3em] font-bold transition-all duration-500 flex items-center justify-center gap-4">
                  Send Message <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
