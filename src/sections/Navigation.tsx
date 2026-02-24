import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Menu, X, Instagram } from 'lucide-react';

const luxuryEase = [0.16, 1, 0.3, 1] as const;

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Wedding Cakes', href: '#offerings' },
  { name: 'Postal Bakes', href: '#postal-bakes' },
  { name: 'About Sophia', href: '#about' },
  { name: 'Contact', href: '#footer' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const mobileMenuVariants: Variants = {
    closed: { x: '100%' },
    open: { 
      x: 0,
      transition: { duration: 0.5, ease: luxuryEase }
    },
    exit: { 
      x: '100%',
      transition: { duration: 0.5, ease: luxuryEase }
    }
  };

  const linkVariants: Variants = {
    closed: { opacity: 0, x: 20 },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: { delay: 0.1 * i, duration: 0.4 }
    })
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: luxuryEase }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-luxury ${
          isScrolled
            ? 'py-3 backdrop-blur-xl bg-cream-50/90 shadow-soft'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="flex items-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="font-serif text-2xl sm:text-3xl font-semibold text-espresso tracking-tight">
                Desire Cakes
              </span>
            </motion.a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="relative text-sm font-medium text-espresso/80 hover:text-espresso transition-colors duration-300"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  whileHover={{ y: -2 }}
                >
                  {link.name}
                  <motion.span
                    className="absolute -bottom-1 left-0 w-0 h-px bg-espresso"
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              <motion.a
                href="https://instagram.com/_desire_cakes_"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-espresso/5 hover:bg-espresso/10 transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Instagram className="w-4 h-4 text-espresso" />
              </motion.a>

              <motion.a
                href="#footer"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#footer');
                }}
                className="hidden sm:inline-flex items-center px-5 py-2.5 bg-espresso text-cream-50 text-sm font-medium rounded-full hover:bg-espresso-light transition-colors duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Get in Touch
              </motion.a>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-espresso/5 hover:bg-espresso/10 transition-colors duration-300"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5 text-espresso" />
                ) : (
                  <Menu className="w-5 h-5 text-espresso" />
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-espresso/20 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              variants={mobileMenuVariants}
              initial="closed"
              animate="open"
              exit="exit"
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-cream-50 shadow-elevated"
            >
              <div className="flex flex-col h-full pt-24 pb-8 px-8">
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link, index) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }}
                      className="py-4 text-2xl font-serif text-espresso hover:text-espresso/70 transition-colors duration-300 border-b border-espresso/10"
                      variants={linkVariants}
                      custom={index}
                      initial="closed"
                      animate="open"
                    >
                      {link.name}
                    </motion.a>
                  ))}
                </nav>

                <div className="mt-auto">
                  <div className="flex items-center gap-4 mb-6">
                    <a
                      href="https://instagram.com/_desire_cakes_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-12 h-12 rounded-full bg-espresso/5 hover:bg-espresso/10 transition-colors duration-300"
                    >
                      <Instagram className="w-5 h-5 text-espresso" />
                    </a>
                    <span className="text-sm text-espresso/60">@_desire_cakes_</span>
                  </div>
                  <p className="text-sm text-espresso/50">
                    © 2024 Desire Cakes
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
