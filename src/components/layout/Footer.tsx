/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="bg-beige-dark py-24 px-10 md:px-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="max-w-xs">
          <h2 className="text-2xl font-serif mb-4">Prakriti</h2>
          <p className="text-sm text-primary/60 leading-relaxed overflow-hidden">
            Honoring the nature within through ancient Ayurvedic wisdom and tranquil luxury.
          </p>
        </div>

        <div className="flex flex-wrap gap-12 text-label">
          <div className="flex flex-col gap-4">
            <span className="text-primary/40">Journey</span>
            <Link to="/" className="hover:text-accent">Philosophy</Link>
            <Link to="/" className="hover:text-accent">Treatments</Link>
            <Link to="/" className="hover:text-accent">Healers</Link>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-primary/40">Care</span>
            <Link to="/" className="hover:text-accent">Privacy Policy</Link>
            <Link to="/" className="hover:text-accent">Sustainability</Link>
            <Link to="/" className="hover:text-accent">Contact</Link>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4 text-label text-primary/40">
        <p>© 2024 Prakriti Ayurvedic Spa. Honoring the nature within.</p>
        <p>Made with intention.</p>
      </div>
    </footer>
  );
}
