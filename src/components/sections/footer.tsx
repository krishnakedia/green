import Link from 'next/link';
import { Container } from '@/components/ui/container';
import { Mail, Phone, MapPin } from 'lucide-react';

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" fill="none" stroke="currentColor" strokeWidth="2"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/20 to-transparent" />
        
        <Container className="relative py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">CG</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">Canyon Greens</h3>
                  <p className="text-xs text-gray-400">Premium Spices & Grains</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                Discover the finest collection of handpicked, all-natural spices. 
                Backed by RD ORGANIC CIBO PVT LTD, we bring nature&apos;s best to your kitchen.
              </p>
              <div className="flex gap-3">
                <a
                  href="https://www.facebook.com/profile.php?id=61576914798007"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-emerald-500 transition-colors"
                >
                  <FacebookIcon className="h-5 w-5" />
                </a>
                <a
                  href="https://www.instagram.com/canyon.greens/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-emerald-500 transition-colors"
                >
                  <InstagramIcon className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['Home', 'Products', 'About Us', 'Blog', 'Contact'].map((link) => (
                  <li key={link}>
                    <Link
                      href={link === 'Home' ? '/' : `/${link.toLowerCase().replace(' ', '-')}`}
                      className="text-gray-400 hover:text-emerald-400 transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6">Products</h4>
              <ul className="space-y-3">
                {[
                  { label: 'Spices', slug: 'spices' },
                  { label: 'Millets', slug: 'millets' },
                  { label: 'Natural Sweeteners', slug: 'natural-sweeteners' },
                  { label: 'Herbs', slug: 'herbs' },
                ].map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/products?category=${item.slug}`}
                      className="text-gray-400 hover:text-emerald-400 transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-6">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-400 mt-0.5" />
                  <span className="text-gray-400 text-sm">
                    RD ORGANIC CIBO PVT LTD, Monikhola, Narayanpur, Gopalpur, SRCM Rd, Rajarhat, Kolkata, West Bengal 700136
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-emerald-400" />
                  <a href="tel:+918420130273" className="text-gray-400 hover:text-emerald-400 transition-colors">
                    +91 8420130273
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-emerald-400" />
                  <a href="mailto:feedback@canyongreens.in" className="text-gray-400 hover:text-emerald-400 transition-colors">
                    feedback@canyongreens.in
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-400 text-sm">
                © {new Date().getFullYear()} Canyon Greens. All rights reserved.
              </p>
              <p className="text-gray-400 text-sm">
                GST: 19AAMCR0470N1ZT
              </p>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
