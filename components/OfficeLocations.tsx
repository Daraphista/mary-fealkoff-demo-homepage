'use client';

import React from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

{/* NEW SECTION */}
{/* NOTE: Only one confirmed office location exists (3303 Northland Dr. Ste. 100, Austin, TX 78731).
    The other two locations below are fictional placeholders for layout demonstration only.
    TODO: Client to provide — confirm which locations to display, or remove this section. */}

const locationCards = [
  {
    city: 'Austin — Central',
    address: '3303 Northland Drive, Suite 100',
    cityState: 'Austin, TX 78731',
    phone: '(512) 407-2424'
  },
  {
    city: 'Austin — South', // TODO: Client to provide — fictional placeholder
    address: '2400 South Congress Avenue, Suite 200',
    cityState: 'Austin, TX 78704',
    phone: '(512) 555-0183' // TODO: Client to provide
  },
  {
    city: 'Westlake', // TODO: Client to provide — fictional placeholder
    address: '3300 Bee Cave Road, Suite 110',
    cityState: 'Austin, TX 78746',
    phone: '(512) 555-0197' // TODO: Client to provide
  }
];

const OfficeLocations = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-medium text-amber-800 mb-8">
            <span>✦</span>
            <span>Example Section — This is a preview of what this section could look like on your site</span>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-xs mb-4 block">Find Us</span>
            <h2 className="text-5xl md:text-7xl font-display text-luxury-dark">
              OUR <span className="italic">OFFICES</span>
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {locationCards.map((location, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group border border-luxury-dark/10 hover:border-gold transition-all duration-500 p-12 space-y-6"
            >
              <MapPin className="text-gold" size={32} strokeWidth={1} />
              <div className="space-y-2">
                <h3 className="text-xl font-display text-luxury-dark group-hover:text-gold transition-colors duration-500">{location.city}</h3>
                <p className="text-luxury-dark/60 text-sm leading-relaxed">
                  {location.address}<br />
                  {location.cityState}
                </p>
              </div>
              <div className="pt-4 border-t border-luxury-dark/10">
                <p className="text-luxury-dark/40 text-xs uppercase tracking-widest">{location.phone}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfficeLocations;
