/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export function CTA() {
  return (
    <section className="py-24 px-10 md:px-16 max-w-7xl mx-auto">
      <div className="relative bg-primary rounded-xl overflow-hidden min-h-[500px] flex items-center shadow-soft">
        {/* Abstract Background Texture */}
        <div className="absolute inset-0 opacity-20 z-0">
           <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBHm8Fd4To835QGX6Fj0vwtM1zQ1A7cm_nIWCNSHirHH5JAoXNkXDDxp9jQB1-2UVMePryf1smIMEmTQOiVN6Gd_JbRpl0LQDV0U_OBe7mh5n1HDCzf2jOsB7ToIOIFuLvNIiu8f49lrJnr90k3-j2qB48KUrdWAZgaPX1Av0i3ncoKR3RNJTYmfQkXe1tKVgilsIq5BLkblYYW0pJgK92vsu3YWzxF-qq_iP3GY2tDgH8sRKFmrjqrrR8IM3mi-hbDJdk6zTT4zg" 
            alt="Organic leaf textures"
            className="w-full h-full object-cover grayscale"
          />
        </div>

        <div className="relative z-10 w-full max-w-3xl p-12 md:p-24 text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">
              Begin Your Journey to Prakriti
            </h2>
            <p className="text-lg text-white/70 mb-12 max-w-md leading-relaxed">
              Join us for a consultation and discover the path to your true nature. Your restoration starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-accent text-primary text-label px-10 py-5 rounded-full"
              >
                Book Your Consultation
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="border border-white/30 text-white text-label px-10 py-5 rounded-full hover:bg-white/10 transition-colors"
              >
                Contact Our Team
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
