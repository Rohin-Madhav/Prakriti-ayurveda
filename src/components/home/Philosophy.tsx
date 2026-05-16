/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Leaf, Sprout } from 'lucide-react';

export function Philosophy() {
  return (
    <section id="philosophy" className="py-24 md:py-32 px-10 md:px-16 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 order-2 lg:order-1"
        >
          <div className="relative p-12 bg-beige-dark rounded-xl overflow-hidden shadow-soft">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGE2qovPfjryBeDP7O2mkwskklOrV0BiIB1D3bwPQQkq0_UPK451u9c0xTKc-CklgV5yqmDvfu-EV-knk0AKNm07v1rhLWWRbCJ58-j4tL14FSBwN_kShUdvQTILVRNRXSlG6LrPUdB-dsfvUFVfvqVGOEk15HloWJ_WNoOG7mY2ci4-Us0xDFiXcfpID9FRlTig_XTTa4vD5I2aZN_wJckXQnIvROrPw9hsCRu48Lna_LObzH7HNICMchUiUzgTunczKNBoYEbQQ" 
              alt="Ayurvedic elements"
              className="w-full aspect-[4/5] object-cover rounded-lg"
            />
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 order-1 lg:order-2"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-8 leading-tight">
            The Five Elements of Healing
          </h2>
          <p className="text-lg text-primary/70 mb-12 leading-relaxed">
            Prakriti is built upon the foundational belief that we are microcosms of the universe. By balancing the five elements—Ether, Air, Fire, Water, and Earth—we restore the natural state of ease within the body.
          </p>
          
          <div className="space-y-10">
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 flex-shrink-0 bg-secondary/10 rounded-full flex items-center justify-center text-secondary">
                <Leaf className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-serif text-primary mb-2">Holistic Wisdom</h4>
                <p className="text-primary/60">Every treatment is customized to your unique dosha, ensuring a path to wellness that is as individual as you are.</p>
              </div>
            </div>
            
            <div className="flex gap-6 items-start">
              <div className="w-12 h-12 flex-shrink-0 bg-primary/5 rounded-full flex items-center justify-center text-primary">
                <Sprout className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-xl font-serif text-primary mb-2">Pure Origins</h4>
                <p className="text-primary/60">We source rare herbs and oils from organic gardens in Kerala, maintaining the potency and purity of ancient lineages.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
