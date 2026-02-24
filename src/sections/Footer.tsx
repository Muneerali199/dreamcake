import { useRef, useState } from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import { Instagram, Mail, Phone, MapPin, ArrowRight, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const luxuryEase = [0.16, 1, 0.3, 1] as const;

export default function Footer() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  return (
    <footer
      ref={sectionRef}
      id="footer"
      className="relative bg-espresso text-cream-50 overflow-hidden"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-champagne/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-blush/5 blur-3xl" />
      </div>

      {/* Main CTA Section */}
      <div className="relative z-10 py-24 sm:py-32 lg:py-40 border-b border-cream-50/10">
        <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2
              variants={itemVariants}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-medium leading-[0.95] mb-8"
            >
              Let&apos;s Bake
              <br />
              <span className="italic font-light text-champagne">Memories</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-cream-50/70 leading-relaxed max-w-2xl mx-auto mb-10"
            >
              Ready to create something beautiful together? Whether it&apos;s a wedding, 
              birthday, or just because—I&apos;d love to hear from you.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <motion.a
                href="tel:07713590977"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-cream-50 text-espresso rounded-full font-medium hover:bg-white transition-colors duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Phone className="w-5 h-5" />
                Call Sophia
              </motion.a>

              <motion.a
                href="mailto:desire.cakes@yahoo.co.uk"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-cream-50/20 text-cream-50 rounded-full font-medium hover:border-cream-50/40 hover:bg-cream-50/5 transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Mail className="w-5 h-5" />
                Send an Email
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="relative z-10 py-16 sm:py-20">
        <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8"
          >
            {/* Brand Column */}
            <motion.div variants={itemVariants} className="lg:col-span-1">
              <h3 className="font-serif text-3xl font-medium mb-4">
                Desire Cakes
              </h3>
              <p className="text-cream-50/60 leading-relaxed mb-6">
                Bespoke celebration cakes and artisanal bakes crafted with love in the Cotswolds.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com/_desire_cakes_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-cream-50/10 flex items-center justify-center hover:bg-cream-50/20 transition-colors duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants}>
              <h4 className="font-medium text-sm uppercase tracking-widest text-cream-50/40 mb-6">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {[
                  { name: 'Home', href: '#home' },
                  { name: 'Wedding Cakes', href: '#offerings' },
                  { name: 'Postal Bakes', href: '#postal-bakes' },
                  { name: 'About Sophia', href: '#about' },
                ].map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-cream-50/70 hover:text-cream-50 transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants}>
              <h4 className="font-medium text-sm uppercase tracking-widest text-cream-50/40 mb-6">
                Get in Touch
              </h4>
              <ul className="space-y-4">
                <li>
                  <a
                    href="tel:07713590977"
                    className="flex items-center gap-3 text-cream-50/70 hover:text-cream-50 transition-colors duration-300"
                  >
                    <Phone className="w-4 h-4" />
                    07713 590977
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:desire.cakes@yahoo.co.uk"
                    className="flex items-center gap-3 text-cream-50/70 hover:text-cream-50 transition-colors duration-300"
                  >
                    <Mail className="w-4 h-4" />
                    desire.cakes@yahoo.co.uk
                  </a>
                </li>
                <li className="flex items-start gap-3 text-cream-50/70">
                  <MapPin className="w-4 h-4 mt-1 shrink-0" />
                  <span>Cheltenham &<br />The Cotswolds</span>
                </li>
              </ul>
            </motion.div>

            {/* Newsletter */}
            <motion.div variants={itemVariants}>
              <h4 className="font-medium text-sm uppercase tracking-widest text-cream-50/40 mb-6">
                Newsletter
              </h4>
              <p className="text-cream-50/60 text-sm mb-4">
                Subscribe for seasonal specials and baking tips.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <div className="relative flex-1">
                  <Input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-cream-50/10 border-cream-50/20 text-cream-50 placeholder:text-cream-50/40 rounded-full pr-4 pl-4 py-2 focus:border-champagne focus:ring-champagne"
                  />
                </div>
                <Button
                  type="submit"
                  size="icon"
                  className="rounded-full bg-champagne hover:bg-champagne-light text-espresso shrink-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>
              {isSubscribed && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-champagne text-sm mt-2"
                >
                  Thank you for subscribing!
                </motion.p>
              )}
            </motion.div>
          </motion.div>

          {/* Bottom Bar */}
          <motion.div
            variants={itemVariants}
            className="mt-16 pt-8 border-t border-cream-50/10 flex flex-col sm:flex-row justify-between items-center gap-4"
          >
            <p className="text-cream-50/40 text-sm">
              © {new Date().getFullYear()} Desire Cakes. All rights reserved.
            </p>
            <p className="text-cream-50/40 text-sm">
              Handcrafted with love in the Cotswolds
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
