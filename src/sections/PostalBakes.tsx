import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence, type Variants } from 'framer-motion';
import { Plus, Minus, ShoppingBag, Truck, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';

const luxuryEase = [0.16, 1, 0.3, 1] as const;

const products = [
  {
    id: 1,
    name: '32 Cookie Selection Box',
    description: 'Our signature assortment featuring NY Triple Chocolate, Red Velvet, and Gingerbread & White Chocolate cookies.',
    price: 18.00,
    image: '/cookie-box.jpg',
    badge: 'Bestseller',
  },
  {
    id: 2,
    name: 'Red Velvet Cookies',
    description: 'Rich, velvety cookies with a hint of cocoa and creamy white chocolate chips. Box of 8.',
    price: 12.00,
    image: '/celebration-cake.jpg',
    badge: null,
  },
  {
    id: 3,
    name: 'NY Triple Chocolate',
    description: 'Decadent dark, milk, and white chocolate cookies. The ultimate chocolate lover\'s dream. Box of 8.',
    price: 12.00,
    image: '/traybakes.jpg',
    badge: 'New',
  },
];

interface CartItem {
  id: number;
  quantity: number;
}

export default function PostalBakes() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (productId: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { id: productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
      return prev.filter((item) => item.id !== productId);
    });
  };

  const getQuantity = (productId: number) => {
    return cart.find((item) => item.id === productId)?.quantity || 0;
  };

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
      id="postal-bakes"
      className="relative py-24 sm:py-32 lg:py-40 bg-cream-100 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-champagne/30 blur-3xl" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-blush/20 blur-3xl" />
      </div>

      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16"
        >
          <div className="max-w-2xl">
            <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
              <div className="w-12 h-px bg-espresso/30" />
              <span className="text-sm font-medium text-espresso/60 uppercase tracking-widest">
                Postal Bakes
              </span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-espresso leading-tight"
            >
              Delivered To <span className="italic font-light">Your Door</span>
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-6 text-lg text-espresso/70 leading-relaxed"
            >
              Can&apos;t make it to the Cotswolds? No problem. Our postal cookie boxes 
              bring a taste of Desire Cakes to homes across the UK.
            </motion.p>
          </div>

          {/* Features */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-4"
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-cream-50 border border-espresso/10">
              <Truck className="w-4 h-4 text-espresso" />
              <span className="text-sm text-espresso/70">UK Wide Delivery</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-cream-50 border border-espresso/10">
              <Package className="w-4 h-4 text-espresso" />
              <span className="text-sm text-espresso/70">Freshly Baked</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {products.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              className="group bg-cream-50 rounded-3xl overflow-hidden shadow-soft hover:shadow-elevated transition-shadow duration-500"
            >
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-espresso text-cream-50 text-xs font-medium">
                    {product.badge}
                  </div>
                )}

                {/* Quick Add Overlay */}
                <div className="absolute inset-0 bg-espresso/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    {getQuantity(product.id) === 0 ? (
                      <motion.button
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        onClick={() => addToCart(product.id)}
                        className="flex items-center gap-2 px-6 py-3 bg-cream-50 text-espresso rounded-full font-medium hover:bg-white transition-colors duration-300"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        Add to Cart
                      </motion.button>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex items-center gap-4 px-4 py-3 bg-cream-50 rounded-full"
                      >
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="w-8 h-8 rounded-full bg-espresso/10 flex items-center justify-center hover:bg-espresso/20 transition-colors"
                        >
                          <Minus className="w-4 h-4 text-espresso" />
                        </button>
                        <span className="font-medium text-espresso min-w-[1.5rem] text-center">
                          {getQuantity(product.id)}
                        </span>
                        <button
                          onClick={() => addToCart(product.id)}
                          className="w-8 h-8 rounded-full bg-espresso/10 flex items-center justify-center hover:bg-espresso/20 transition-colors"
                        >
                          <Plus className="w-4 h-4 text-espresso" />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-medium text-espresso mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-espresso/60 leading-relaxed mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-serif text-2xl font-semibold text-espresso">
                    £{product.price.toFixed(2)}
                  </span>
                  
                  {/* Mobile Add Button */}
                  <div className="md:hidden">
                    {getQuantity(product.id) === 0 ? (
                      <Button
                        size="sm"
                        onClick={() => addToCart(product.id)}
                        className="rounded-full bg-espresso hover:bg-espresso-light"
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="w-8 h-8 rounded-full bg-espresso/10 flex items-center justify-center"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-medium">{getQuantity(product.id)}</span>
                        <button
                          onClick={() => addToCart(product.id)}
                          className="w-8 h-8 rounded-full bg-espresso/10 flex items-center justify-center"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Cart Summary */}
        <AnimatePresence>
          {cart.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
            >
              <div className="flex items-center gap-4 px-6 py-4 bg-espresso text-cream-50 rounded-full shadow-elevated">
                <ShoppingBag className="w-5 h-5" />
                <span className="font-medium">
                  {cart.reduce((acc, item) => acc + item.quantity, 0)} items
                </span>
                <span className="text-cream-50/60">|</span>
                <span className="font-serif font-semibold">
                  £{cart.reduce((acc, item) => {
                    const product = products.find((p) => p.id === item.id);
                    return acc + (product?.price || 0) * item.quantity;
                  }, 0).toFixed(2)}
                </span>
                <Button
                  size="sm"
                  className="ml-2 bg-cream-50 text-espresso hover:bg-white rounded-full"
                >
                  Checkout
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
