'use client';

import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const communities = [
  {
    name: 'Travis Heights',
    image: '/images/community-shot.png',
    desc: "One of Austin's most character-rich neighborhoods, known for its tree-lined streets, proximity to South Congress, and a tight-knit community feel that attracts buyers who want walkability without sacrificing privacy."
  },
  {
    name: 'Clarksville',
    image: '/images/luxury-exterior-5.jpg',
    desc: "A historic enclave just west of downtown, with bungalows, boutiques, and one of Austin's most enduring senses of place. Long sought-after, consistently competitive."
  },
  {
    name: 'Westlake',
    image: '/images/luxury-exterior-6.png',
    desc: 'The gold standard for Austin luxury. Premier schools, sprawling estates, and Hill Country views draw high-net-worth buyers and families seeking space without compromise.'
  },
  {
    name: 'Lost Creek',
    image: '/images/luxury-exterior-7.png',
    desc: 'A quiet, wooded pocket community in the Westlake area offering privacy, large lots, and access to top-rated schools — ideal for buyers prioritizing space and seclusion.'
  },
  {
    name: 'Tarrytown',
    image: '/images/luxury-exterior-8.png',
    desc: "Established and elegant. One of Austin's oldest affluent neighborhoods, with grand homes, mature trees, and a prime position between downtown and Lake Austin."
  },
  {
    name: 'Zilker',
    image: '/images/luxury-exterior-2.webp',
    desc: 'Adjacent to Zilker Park and Barton Springs, this neighborhood attracts buyers who want walkability, community, and easy access to everything Austin does best.'
  },
  {
    name: 'Bee Cave',
    image: '/images/luxury-exterior-3.jpg',
    desc: 'A fast-growing enclave west of Austin offering luxury homes, Hill Country settings, and a lifestyle anchored by the Hill Country Galleria and Lake Travis proximity.'
  },
  {
    name: 'Downtown Austin',
    image: '/images/luxury-exterior-4.webp',
    desc: 'Urban luxury for buyers who want to be in the center of it all — high-rise living, walkable dining and culture, and a market that rewards precision timing.'
  }
];

const Communities = () => {
  return (
    <section className="py-32 bg-luxury-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Explore Areas</span>
            <h2 className="text-5xl md:text-7xl font-display text-white mb-8">
              THE NEIGHBORHOODS <span className="italic">THAT DEFINE AUSTIN</span>
            </h2>
            <p className="text-white/50 leading-relaxed font-light">
              Deep local knowledge across the city&apos;s most coveted addresses.
            </p>
          </motion.div>
          <button className="group flex items-center gap-4 text-xs uppercase tracking-widest text-white hover:text-gold transition-colors mb-4">
            View All Communities <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
          {communities.map((area, i) => (
            <motion.div
              key={area.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative group aspect-square overflow-hidden cursor-pointer bg-luxury-black"
            >
              <img
                src={area.image}
                alt={area.name}
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:opacity-40"
              />
              <div className="absolute inset-x-0 bottom-0 p-10 translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                <h3 className="text-white text-3xl font-display mb-4">{area.name}</h3>
                <div className="h-[1px] w-0 group-hover:w-full bg-gold transition-all duration-700 mb-4" />
                <p className="text-white/0 group-hover:text-white/70 text-sm leading-relaxed transition-all duration-500 delay-100">
                  {area.desc}
                </p>
              </div>
              <div className="absolute top-10 right-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <ArrowRight className="text-gold" size={24} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Communities;
