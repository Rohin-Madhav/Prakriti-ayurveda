/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

export function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-beige-dark overflow-hidden">
      <div className="max-w-4xl mx-auto px-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <Quote className="w-12 h-12 text-secondary/30 mx-auto mb-10" />
          <h2 className="text-2xl md:text-4xl font-serif italic text-primary leading-relaxed mb-12">
            "Prakriti is not just a spa; it is a homecoming. I arrived feeling fragmented and left with a profound sense of integration. The Shirodhara treatment was a spiritual turning point."
          </h2>
          <div className="flex items-center justify-center gap-6">
            <div className="h-px w-12 bg-accent/30" />
            <p className="text-label text-primary tracking-[0.3em]">Elena Moretti, Creative Director</p>
            <div className="h-px w-12 bg-accent/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
