'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, Search, User, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-2'
          : 'bg-transparent py-4'
      )}
    >
      <Container>
        <nav className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-12 w-12">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl rotate-3" />
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-green-700 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-lg">CG</span>
              </div>
            </div>
            <div>
              <h1 className={cn(
                'font-bold text-xl transition-colors',
                isScrolled ? 'text-gray-900' : 'text-white'
              )}>
                Canyon Greens
              </h1>
              <p className={cn(
                'text-xs transition-colors',
                isScrolled ? 'text-gray-500' : 'text-white/80'
              )}>
                Premium Spices & Grains
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative font-medium transition-colors hover:text-emerald-500',
                  isScrolled ? 'text-gray-700' : 'text-white'
                )}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button className={cn(
              'p-2 rounded-xl transition-colors',
              isScrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'
            )}>
              <Search className={cn('h-5 w-5', isScrolled ? 'text-gray-700' : 'text-white')} />
            </button>
            
            <button 
              className={cn(
                'p-2 rounded-xl transition-colors relative',
                isScrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'
              )}
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className={cn('h-5 w-5', isScrolled ? 'text-gray-700' : 'text-white')} />
              <span className="absolute -top-1 -right-1 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>

            <Button
              variant={isScrolled ? 'primary' : 'glass'}
              size="sm"
              className="hidden md:flex"
            >
              <Phone className="h-4 w-4" />
              +91 8420130273
            </Button>

            <button
              className={cn(
                'md:hidden p-2 rounded-xl transition-colors',
                isScrolled ? 'hover:bg-gray-100' : 'hover:bg-white/10'
              )}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <X className={cn('h-6 w-6', isScrolled ? 'text-gray-700' : 'text-white')} />
              ) : (
                <Menu className={cn('h-6 w-6', isScrolled ? 'text-gray-700' : 'text-white')} />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden mt-4 pb-4"
            >
              <div className="bg-white rounded-2xl shadow-xl p-4 space-y-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      className="block px-4 py-3 rounded-xl text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 font-medium transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
                <div className="pt-2 border-t">
                  <Link
                    href="tel:+918420130273"
                    className="flex items-center gap-2 px-4 py-3 text-emerald-600 font-medium"
                  >
                    <Phone className="h-5 w-5" />
                    +91 8420130273
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
