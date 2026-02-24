import { useEffect, useRef } from 'react';
import { ReactLenis } from 'lenis/react';
import { motion, AnimatePresence } from 'framer-motion';

import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import Marquee from './sections/Marquee';
import About from './sections/About';
import Offerings from './sections/Offerings';
import PostalBakes from './sections/PostalBakes';
import Footer from './sections/Footer';

function App() {
  const lenisRef = useRef<typeof ReactLenis>(null);

  useEffect(() => {
    const handleResize = () => {
      if (lenisRef.current) {
        // @ts-expect-error - Lenis ref type issue
        lenisRef.current.resize();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <ReactLenis
      root
      options={{
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      }}
    >
      <div className="relative min-h-screen bg-cream-50">
        {/* Page Load Animation */}
        <AnimatePresence>
          <motion.div
            key="page-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as const }}
          >
            {/* Navigation */}
            <Navigation />

            {/* Main Content */}
            <main>
              {/* Hero Section */}
              <Hero />

              {/* Scrolling Marquee */}
              <Marquee />

              {/* About Sophia Section */}
              <About />

              {/* Offerings Bento Grid */}
              <Offerings />

              {/* Featured Postal Bakes */}
              <PostalBakes />

              {/* Footer */}
              <Footer />
            </main>
          </motion.div>
        </AnimatePresence>

        {/* Global Decorative Elements */}
        <div className="fixed inset-0 pointer-events-none z-0">
          {/* Subtle grain texture overlay */}
          <div 
            className="absolute inset-0 opacity-[0.015]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }}
          />
        </div>
      </div>
    </ReactLenis>
  );
}

export default App;
