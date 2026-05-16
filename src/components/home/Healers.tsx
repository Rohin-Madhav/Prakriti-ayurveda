/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export function Healers() {
  return (
    <section id="healers" className="py-24 md:py-32 px-10 md:px-16 max-w-7xl mx-auto overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-24 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative order-2 lg:order-1"
        >
          <div className="aspect-[4/5] bg-beige-dark rounded-xl overflow-hidden shadow-soft">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDK10LZkBQeSNc22Urwgd_0U3sGomuUSZay8t5CPs7A-B_KY1oZzZWf3It1bARqBRXAcLhcyNg48aIjMScxhvPeXGKX-pZNl5-iexfX47fRKclcJLk7i1MS565VnjDSW1otzKQ2FVuqxr_hDQzDJtz8K2k0rvAkhpx34q_GBNMiEW5toVStN_fN-8Uiiikt4qHPxDSfqr90D9A-3vyoypDAp8Z2pJ7kQyU59Ktn0I5-XX9oRiIjIOi8dczXvR9wdV9RsqJ0vSTehJo" 
              alt="Ayurvedic practitioner at work" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -left-8 bg-primary text-white p-10 rounded-lg hidden md:block shadow-soft">
            <p className="text-3xl font-serif mb-1">35+</p>
            <p className="text-label text-white/60">Years of Tradition</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="order-1 lg:order-2"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-8">Guided by Ancient Wisdom</h2>
          <p className="text-lg text-primary/70 mb-12 leading-relaxed max-w-xl">
            Our practitioners are more than therapists; they are lineage holders and wellness architects. With decades of study in classical Ayurvedic texts, they guide you toward balance with deep intuition and compassionate care.
          </p>
          
          <div className="grid grid-cols-2 gap-12">
            <div className="text-center group">
              <div className="aspect-square rounded-full overflow-hidden mb-6 grayscale group-hover:grayscale-0 transition-all duration-700 shadow-soft">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCExR-y5shvg5v8paedBjnnnUunHV4asqsHa0S4Q-wwGD-sO1M7QUmkXplOLUmPnXV4QQ9g06MwUY_WoK-34GL4AFYPIRL2Zp3_-6yE-OdNO2_GQbgjaGBjCQxBMIYnWFldF48-8DXUsVwb1ZOjVLUtWZ5xQmA4Ev9fQ-lKrUJHL0P_PmRDcAJ6hMLkZVyBB872-CLkHQbDmS23Dh-XSXzKEigLylEFd4LIlXdj8uyjk-LbY-qXoWxD8y67qN4CvD35AkhKp8WuUco" 
                  alt="Dr. Ananya Nair" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-xl font-serif text-primary mb-1">Dr. Ananya Nair</h4>
              <p className="text-label text-primary/40">Ayurvedic Physician</p>
            </div>
            
            <div className="text-center group">
              <div className="aspect-square rounded-full overflow-hidden mb-6 grayscale group-hover:grayscale-0 transition-all duration-700 shadow-soft">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDY9zE2bkWPNvNQesr4B22KloR5B4aaCszmsivz8O7Uvf6XBPV0PKw6Adm671eg0G0NJwEBk8HD5AE2GCo9QXp3fpR2jeniStLRBiD5TWH92jroMkpqYY8kC_jqaVtOOnadxZlpqPNXR8ZmT3q0rUqIKM8oAuqVPEpN-ULkLU-7ukckZe9U_sVnKeMJGa9Xp-zi2ttEJMkL9pX7i4k6k8UQlbAZr8_WOPzH1sxElD_WF6a-yoTGzeBUTXpeC0yE-JRAvgp8AHA0NQ8" 
                  alt="Master Ravi Das" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h4 className="text-xl font-serif text-primary mb-1">Master Ravi Das</h4>
              <p className="text-label text-primary/40">Senior Marma Therapist</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
