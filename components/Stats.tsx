'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

const stats = [
  { label: 'Years in Real Estate', display: '38+', numericValue: 38, suffix: '+' },
  { label: 'Nationwide Berkshire Hathaway Ranking', display: 'Top 1%', numericValue: null, suffix: '' },
  { label: "Chairman's Circle Diamond Awards", display: 'Multiple', numericValue: null, suffix: '' },
  { label: 'Major Markets: Austin & Los Angeles', display: '2', numericValue: 2, suffix: '' },
  { label: 'Career Sales Volume', display: null, numericValue: null, suffix: '' }, // TODO: Client to provide
  { label: 'Transactions Closed', display: null, numericValue: null, suffix: '' }, // TODO: Client to provide
];

const Counter = ({ value, suffix = '' }: { value: number; suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;
    const totalMilliseconds = 2000;
    const incrementTime = totalMilliseconds / end;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);
    return () => clearInterval(timer);
  }, [value]);

  return <span>{count}{suffix}</span>;
};

const Stats = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display text-luxury-dark mb-6">
              A TRACK RECORD <span className="italic">THAT SPEAKS</span>
            </h2>
            <p className="text-luxury-dark/50 max-w-2xl mx-auto uppercase tracking-widest text-xs mb-6">
              Four decades of expertise. One market at a time.
            </p>
            <p className="text-luxury-dark/60 max-w-2xl mx-auto leading-relaxed font-light">
              Since 1987, Mary Fealkoff has built a reputation on straight talk, strategic marketing, and results. Her clients return — and they refer — because the process is handled with care from first conversation to closing.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-20 gap-x-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center group"
            >
              <div className="text-5xl md:text-7xl font-display text-luxury-dark mb-4 group-hover:text-gold transition-colors duration-500">
                {stat.display === null ? (
                  <span className="text-luxury-dark/20 text-4xl">{/* TODO: Client to provide */}TBD</span>
                ) : stat.numericValue !== null ? (
                  <Counter value={stat.numericValue} suffix={stat.suffix} />
                ) : (
                  <span>{stat.display}</span>
                )}
              </div>
              <div className="w-8 h-[1px] bg-gold mx-auto mb-4" />
              <p className="text-[10px] uppercase tracking-[0.4em] text-luxury-dark/40">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-32 flex flex-col md:flex-row gap-10 justify-center">
          <button className="border border-luxury-dark/10 hover:border-gold px-12 py-5 text-[10px] uppercase tracking-widest transition-all duration-500">
            View Sold Portfolio
          </button>
          <button className="bg-luxury-dark text-white hover:bg-gold px-12 py-5 text-[10px] uppercase tracking-widest transition-all duration-500">
            Explore Active Listings
          </button>
        </div>
      </div>
    </section>
  );
};

export default Stats;
