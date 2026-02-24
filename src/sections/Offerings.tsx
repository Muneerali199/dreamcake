import { useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const luxuryEase = [0.16, 1, 0.3, 1] as const;

const offerings = [
  {
    id: 1,
    title: 'Wedding Cakes',
    description: 'Elegant, bespoke wedding cakes designed to be the centerpiece of your special day. From classic tiers to modern masterpieces.',
    image: '/wedding-cake-2.jpg',
    size: 'large',
  },
  {
    id: 2,
    title: 'Celebration Cakes',
    description: 'Birthdays, anniversaries, and every milestone in between. Custom designs that tell your story.',
    image: '/celebration-cake.jpg',
    size: 'medium',
  },
  {
    id: 3,
    title: 'Traybakes',
    description: 'Perfect for gatherings and corporate events. Brownies, blondies, and more.',
    image: '/traybakes.jpg',
    size: 'medium',
  },
  {
    id: 4,
    title: 'Postal Cookie Boxes',
    description: 'Nationwide delivery of our famous cookies. The perfect gift for any occasion.',
    image: '/cookie-box.jpg',
    size: 'large',
  },
];

export default function Offerings() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: luxuryEase,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="offerings"
      className="relative py-24 sm:py-32 lg:py-40 bg-cream-50 overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 w-96 h-96 -translate-y-1/2 -translate-x-1/2 rounded-full bg-champagne/10 blur-3xl pointer-events-none" />

      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
        >
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-px bg-espresso/30" />
            <span className="text-sm font-medium text-espresso/60 uppercase tracking-widest">
              Our Offerings
            </span>
            <div className="w-12 h-px bg-espresso/30" />
          </motion.div>

          <motion.h2
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-espresso leading-tight"
          >
            Crafted With <span className="italic font-light">Passion</span>
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="mt-6 text-lg text-espresso/70 leading-relaxed"
          >
            From show-stopping wedding cakes to delightful postal treats, 
            each creation is handcrafted with the finest ingredients and utmost care.
          </motion.p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8"
        >
          {offerings.map((offering) => (
            <motion.div
              key={offering.id}
              variants={itemVariants}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer ${
                offering.size === 'large'
                  ? 'lg:col-span-7 aspect-[4/3]'
                  : 'lg:col-span-5 aspect-[4/3]'
              }`}
            >
              {/* Image */}
              <div className="absolute inset-0 overflow-hidden">
                <motion.img
                  src={offering.image}
                  alt={offering.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-luxury"
                  whileHover={{ scale: 1.05 }}
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Content */}
              <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                {/* Hover Reveal Text */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="mb-4"
                >
                  <span className="inline-flex items-center gap-2 text-cream-50/80 text-sm font-medium">
                    View Gallery
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </motion.div>

                <h3 className="font-serif text-2xl sm:text-3xl font-medium text-cream-50 mb-2">
                  {offering.title}
                </h3>
                <p className="text-cream-50/70 text-sm sm:text-base leading-relaxed max-w-md opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {offering.description}
                </p>
              </div>

              {/* Corner Accent */}
              <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-cream-50/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <ArrowUpRight className="w-5 h-5 text-cream-50" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
