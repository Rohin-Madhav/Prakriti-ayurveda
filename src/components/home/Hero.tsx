/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCedz4t_xFDG_BM1aRMSU731cgu2BgPvwaF16sgcJpyWdsN6UI4NrDFosfgLW6j5NjjbB0v43SwhBehszT0qvzJKxCyDViVyo9V75MjfwWQCB3VZvTM8mKSrerL9GqW0_WoAucVeopFLJvCQp0_NLrBvbWHyha-K0Ol8pW6wDmp5gMGFOTXXTbvmV3579-_Pdf1dThjFQZ8PJsj9wzVFs77fMcKS6ptYwL4qMcffHwB0Blf5RgVmfH50ZTwb-py-SriERKdXTt39kg" 
          alt="Ayurvedic sanctuary"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-beige via-beige/30 to-transparent" />
      </div>

      <div className="relative z-10 px-10 md:px-16 w-full max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-label text-secondary mb-6 block">Honoring the Nature Within</span>
          <h1 className="text-5xl md:text-7xl font-serif text-primary mb-8 leading-[1.1] tracking-tight">
            Find Your Natural Balance
          </h1>
          <p className="text-lg md:text-xl text-primary/70 mb-12 max-w-lg leading-relaxed">
            Experience the ancient wisdom of Ayurveda in a sanctuary designed for profound restoration and spiritual realignment.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-primary text-white text-label px-10 py-5 rounded-full flex items-center justify-center gap-3 group"
            >
              Book an Experience
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.button>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="border border-secondary text-secondary text-label px-10 py-5 rounded-full hover:bg-secondary/5 transition-colors"
            >
              View Treatments
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
