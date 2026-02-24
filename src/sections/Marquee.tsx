import { motion } from 'framer-motion';

const marqueeItems = [
  'Bespoke Wedding Cakes',
  'Handmade Patisserie',
  'Free Local Delivery',
  'Postal Cookie Boxes',
  'Celebration Cakes',
  'Artisanal Traybakes',
  'Luxury Wedding Cakes',
  'Cotswolds Bakery',
];

export default function Marquee() {
  return (
    <section className="relative py-6 bg-espresso overflow-hidden">
      {/* Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/30 to-transparent" />
      
      {/* Marquee Container */}
      <div className="relative flex overflow-hidden">
        <motion.div
          className="flex shrink-0 gap-8 items-center"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 30,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          {/* First set of items */}
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-8 shrink-0"
            >
              <span className="text-cream-50 font-serif text-lg sm:text-xl md:text-2xl font-medium whitespace-nowrap">
                {item}
              </span>
              <span className="text-champagne text-xl">✦</span>
            </div>
          ))}
        </motion.div>

        {/* Duplicate for seamless loop */}
        <motion.div
          className="flex shrink-0 gap-8 items-center"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 30,
            ease: 'linear',
            repeat: Infinity,
          }}
        >
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <div
              key={`dup-${index}`}
              className="flex items-center gap-8 shrink-0"
            >
              <span className="text-cream-50 font-serif text-lg sm:text-xl md:text-2xl font-medium whitespace-nowrap">
                {item}
              </span>
              <span className="text-champagne text-xl">✦</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Bottom Border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/30 to-transparent" />
    </section>
  );
}
