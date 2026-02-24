import { useRef } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import { Award, Heart, ChefHat } from 'lucide-react';

const luxuryEase = [0.16, 1, 0.3, 1] as const;

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: luxuryEase,
      },
    },
  };

  const imageVariants: Variants = {
    hidden: { opacity: 0, scale: 1.1 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: luxuryEase,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 sm:py-32 lg:py-40 bg-cream-50 overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-champagne/10 to-transparent pointer-events-none" />
      
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="relative order-2 lg:order-1"
          >
            <motion.div
              variants={imageVariants}
              className="relative aspect-[3/4] rounded-3xl overflow-hidden"
            >
              <img
                src="/sophia-baking.jpg"
                alt="Sophia - Patisserie Chef"
                className="w-full h-full object-cover"
              />
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/20 via-transparent to-transparent" />
            </motion.div>

            {/* Floating Badge */}
            <motion.div
              variants={itemVariants}
              className="absolute -bottom-6 -right-6 lg:bottom-8 lg:-right-8 bg-cream-50 rounded-2xl p-6 shadow-elevated border border-espresso/5"
            >
              <div className="flex items-center gap-4">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-champagne/30">
                  <ChefHat className="w-7 h-7 text-espresso" />
                </div>
                <div>
                  <p className="font-serif text-2xl font-semibold text-espresso">10+</p>
                  <p className="text-sm text-espresso/60">Years Experience</p>
                </div>
              </div>
            </motion.div>

            {/* Decorative Frame */}
            <div className="absolute -top-4 -left-4 w-full h-full border-2 border-champagne/30 rounded-3xl -z-10" />
          </motion.div>

          {/* Content Side */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="order-1 lg:order-2"
          >
            {/* Section Label */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-espresso/30" />
              <span className="text-sm font-medium text-espresso/60 uppercase tracking-widest">
                About The Baker
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h2
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-espresso leading-tight mb-8"
            >
              Meet <span className="italic font-light">Sophia</span>
            </motion.h2>

            {/* Description */}
            <motion.div variants={itemVariants} className="space-y-6 text-espresso/70 leading-relaxed">
              <p className="text-lg">
                Hello! I&apos;m Sophia, a trained and qualified Patisserie Chef with a passion 
                for creating edible works of art. Based in the heart of the Cotswolds, 
                I founded Desire Cakes with a simple mission: to bring joy through 
                beautifully crafted, delicious baked goods.
              </p>
              <p>
                Every cake I create is a labor of love, meticulously designed and 
                handcrafted to reflect your unique vision. From elegant wedding cakes 
                that become the centerpiece of your special day, to celebration cakes 
                that make birthdays unforgettable, I pour my heart into every detail.
              </p>
              <p>
                My training in classical patisserie techniques, combined with a 
                creative eye for modern design, allows me to offer you the perfect 
                blend of tradition and innovation. Using only the finest ingredients, 
                I ensure that every bite is as delightful as the cake is beautiful.
              </p>
            </motion.div>

            {/* Features */}
            <motion.div
              variants={itemVariants}
              className="grid sm:grid-cols-3 gap-6 mt-10"
            >
              <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-champagne/20">
                <Award className="w-8 h-8 text-espresso mb-3" />
                <h4 className="font-serif text-lg font-medium text-espresso">Qualified Chef</h4>
                <p className="text-sm text-espresso/60 mt-1">Professional Training</p>
              </div>
              <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-blush/20">
                <Heart className="w-8 h-8 text-espresso mb-3" />
                <h4 className="font-serif text-lg font-medium text-espresso">Made with Love</h4>
                <p className="text-sm text-espresso/60 mt-1">Every Creation</p>
              </div>
              <div className="flex flex-col items-center text-center p-5 rounded-2xl bg-champagne/20">
                <ChefHat className="w-8 h-8 text-espresso mb-3" />
                <h4 className="font-serif text-lg font-medium text-espresso">Bespoke Design</h4>
                <p className="text-sm text-espresso/60 mt-1">Unique to You</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
