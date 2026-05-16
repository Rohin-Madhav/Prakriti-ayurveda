/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

const NAV_LINKS = [
  { name: 'Philosophy', href: '#philosophy' },
  { name: 'Treatments', href: '#treatments' },
  { name: 'Healers', href: '#healers' },
  { name: 'Testimonials', href: '#testimonials' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-500 py-6 px-10 md:px-16",
        isScrolled ? "bg-beige/90 organic-blur border-b border-primary/5 py-4" : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif tracking-tight text-primary">
          Prakriti
        </Link>

        <div className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-label text-primary/70 hover:text-primary transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="bg-primary text-white text-label px-8 py-3 rounded-full shadow-soft"
        >
          Book Now
        </motion.button>
      </nav>
    </header>
  );
}
