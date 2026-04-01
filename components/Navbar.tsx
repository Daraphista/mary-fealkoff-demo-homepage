'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Phone, Mail, Instagram, Facebook, Twitter, Linkedin } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Listings', href: '/listings' },
    { name: 'About', href: '/about' },
    { name: 'Communities', href: '/communities' },
    { name: 'Services', href: '/services' },
    { name: 'On TV', href: '/on-tv' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Contact', href: '/contact' },
  ];

  const burgerMenuLinks = [
    { name: 'Listings', href: '/listings' },
    { name: 'About Mary', href: '/about' },
    { name: 'Communities', href: '/communities' },
    { name: 'Services', href: '/services' },
    { name: 'On TV', href: '/on-tv' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Contact', href: '/contact' },
    { name: 'Newsletter', href: '/newsletter' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'frosted-nav py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="relative z-50">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gold rounded-full flex items-center justify-center">
                <span className="text-luxury-black font-display font-bold text-xl">MF</span>
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-display tracking-widest ${isScrolled ? 'text-white' : 'text-white'}`}>MARY FEALKOFF</span>
                <span className="text-[10px] tracking-[0.3em] text-gold uppercase">Luxury Real Estate</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div key={link.name} className="group relative">
                <Link
                  href={link.href}
                  className="text-white text-xs uppercase tracking-widest hover:text-gold transition-colors flex items-center gap-1"
                >
                  {link.name}
                </Link>
              </div>
            ))}
          </div>

          {/* Burger Menu Button */}
          <button
            className="text-white z-50 lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>

          {/* Desktop Burger */}
          <button
            className="hidden lg:block text-white hover:text-gold transition-colors"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={32} />
          </button>
        </div>
      </nav>

      {/* Mega Menu / Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-luxury-black flex flex-col lg:flex-row"
          >
            <div className="flex-1 p-12 flex flex-col justify-center">
              <button
                className="absolute top-8 right-8 text-white hover:text-gold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X size={40} />
              </button>

              <div className="flex flex-col gap-6">
                {burgerMenuLinks.map((link, i) => (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-4xl md:text-6xl font-display text-white hover:text-gold transition-colors"
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="lg:w-1/3 bg-luxury-dark p-12 flex flex-col justify-between border-l border-white/10">
              <div className="space-y-8">
                <div className="aspect-[3/4] relative overflow-hidden bg-gray-700 flex items-center justify-center">
                  <span className="text-white/30 text-sm uppercase tracking-widest">Agent Photo</span>
                </div>
                <div className="space-y-4">
                  <h3 className="text-gold font-display text-2xl">Mary Fealkoff</h3>
                  <p className="text-white/50 text-sm leading-relaxed">
                    Top 1% Nationwide. Berkshire Hathaway HomeServices Texas Realty. 38+ Years in Austin real estate.
                  </p>
                </div>
              </div>

              <div className="space-y-6 pt-8">
                <div className="flex flex-col gap-2">
                  <span className="text-white flex items-center gap-3 text-sm">
                    <Phone size={16} className="text-gold" /> {/* TODO: Client to provide */}[Direct Line TBD]
                  </span>
                  <span className="text-white flex items-center gap-3 text-sm">
                    <Mail size={16} className="text-gold" /> {/* TODO: Client to provide */}[Email TBD]
                  </span>
                </div>
                <div className="flex gap-4">
                  <Instagram className="text-white/50 hover:text-gold cursor-pointer" />
                  <Facebook className="text-white/50 hover:text-gold cursor-pointer" />
                  <Twitter className="text-white/50 hover:text-gold cursor-pointer" />
                  <Linkedin className="text-white/50 hover:text-gold cursor-pointer" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
