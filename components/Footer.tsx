'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Facebook, Twitter, Linkedin, ArrowUp } from 'lucide-react';

const linkGroups = [
  {
    groupName: 'Listings',
    links: ['Active Listings', 'Recently Sold', 'Open Houses']
  },
  {
    groupName: 'About',
    links: ['About Mary', 'Testimonials', 'On TV']
  },
  {
    groupName: 'Communities',
    links: ['Travis Heights', 'Westlake', 'Tarrytown', 'Clarksville', 'All Communities']
  },
  {
    groupName: 'Services',
    links: ['Buy a Home', 'Sell Your Home', 'Request a Valuation', 'Relocate to Austin']
  },
  {
    groupName: 'Connect',
    links: ['Contact Mary', 'Newsletter', 'Schedule a Consultation']
  }
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-luxury-black pt-32 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_1fr] gap-12 mb-32">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center">
                <span className="text-luxury-black font-display font-bold text-2xl">MF</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-display tracking-widest text-white">MARY FEALKOFF</span>
                <span className="text-xs tracking-[0.4em] text-gold uppercase">Luxury Real Estate</span>
              </div>
            </div>
            <p className="text-white/40 max-w-md leading-relaxed font-light">
              Berkshire Hathaway HomeServices Texas Realty. Serving Austin&apos;s most coveted neighborhoods with 38+ years of proven expertise.
            </p>
            <div className="space-y-2 text-white/40 text-sm">
              <p>3303 Northland Drive, Suite 100</p>
              <p>Austin, TX 78731</p>
              <p className="text-[10px] uppercase tracking-widest text-white/20 mt-2">{/* TODO: Client to provide */}[Direct Line TBD]</p>
              <p className="text-[10px] uppercase tracking-widest text-white/20">{/* TODO: Client to provide */}[Email TBD]</p>
            </div>
            <div className="flex gap-6">
              <Instagram className="text-white/20 hover:text-gold cursor-pointer transition-colors" size={20} />
              <Facebook className="text-white/20 hover:text-gold cursor-pointer transition-colors" size={20} />
              <Twitter className="text-white/20 hover:text-gold cursor-pointer transition-colors" size={20} />
              <Linkedin className="text-white/20 hover:text-gold cursor-pointer transition-colors" size={20} />
            </div>
          </div>

          {/* Link Groups */}
          {linkGroups.map((group) => (
            <div key={group.groupName} className="space-y-8">
              <h4 className="text-white font-display text-lg uppercase tracking-widest">{group.groupName}</h4>
              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link
                      href={`/${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="text-white/40 hover:text-gold text-xs uppercase tracking-widest transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8 text-[10px] uppercase tracking-widest text-white/20">
            <p>© 2025 Mary Fealkoff. All Rights Reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-gold transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-gold transition-colors">Terms of Service</Link>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex gap-3 text-[8px] uppercase tracking-widest text-white/20">
              {['REALTOR®', 'MLS', 'Equal Housing Opportunity', 'BHHS Texas Realty'].map((label) => (
                <span key={label} className="border border-white/10 px-2 py-1">{label}</span>
              ))}
            </div>
            <button
              onClick={scrollToTop}
              className="w-12 h-12 border border-white/10 flex items-center justify-center text-white hover:border-gold hover:text-gold transition-all duration-500"
            >
              <ArrowUp size={20} />
            </button>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[8px] text-white/10 uppercase tracking-[0.5em] leading-relaxed max-w-4xl mx-auto">
            Mary Fealkoff is a licensed REALTOR® with Berkshire Hathaway HomeServices Texas Realty. All information is deemed reliable but not guaranteed. Equal Housing Opportunity. Texas Real Estate Commission Consumer Protection Notice. Texas Real Estate Commission Information About Brokerage Services (IABS). ©2025 BHH Affiliates, LLC. An independently owned and operated franchisee of BHH Affiliates, LLC.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
