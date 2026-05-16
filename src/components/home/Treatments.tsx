/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const TREATMENTS = [
  {
    name: 'Abhyanga',
    tag: 'Pitta',
    description: 'A rhythmic, full-body warm oil massage that detoxifies the tissues and calms the nervous system.',
    duration: '90 Minutes',
    price: '$185',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBg7v40d3ew0C4en-o4B1a8nmUMSOZjpw-mWLjVki8RtlKUV0LKMF_aJWt0cUkqUm2i2AyjyC0qOV6gAkc-rJXgX0jf04gLUJ_AI7zDLjKSCWwC44U0wYy-SboFWnDZe9bdRlfqmXOc7NzVxZJpyr9n-KgDIdlScROkJGx6acL0AMyEJgfJcMfpmZYoQUItmZcK5B3xzCMcOWp5aakJKyWY8flyc6DRDM0gBtFQHlTAfrL-ZGNxtr8fakl4m9h1YtGbwDShtmjOGME'
  },
  {
    name: 'Shirodhara',
    tag: 'Vata',
    description: 'A continuous stream of warm medicated oil poured onto the forehead to induce a state of deep meditative bliss.',
    duration: '60 Minutes',
    price: '$210',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnFvCymPjMhArvG4N89-1JAc3ZQjX9RKPEI__vTvU1cRgwEXknYfQyJ-CUAGMjHuGD_JfT_LBv7xBn2ZRpHst0SROeoxttdFDfpthILxQkttCw5S-f8IhklVbc79WuqVs2EUCLXp1OQ7tH1S7LMyFbdEa96i0p0YgIzmcF3B61SBDWHB2xRksHZiAfD2EuK07kXKT6mhZkbV-ZrLxAJmOdDloGZiGOASdiGQgxUbNLNtBCEriyv5sRFKyhneu-jzz-Ma_nM96qbQM'
  },
  {
    name: 'Udvartana',
    tag: 'Kapha',
    description: 'A vigorous dry massage with herbal powders designed to stimulate circulation and refine skin texture.',
    duration: '75 Minutes',
    price: '$165',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCpyOsCjGyK7AXcgLIC7d4Ec__xdo8z3Og2jM3a8U5sQ_aYHiv5aiJ8HbT2YFXmRB99yTLlmCHnFYlkD28FKQtlm_Juwg2d1eBOkAV8639sSBINJmATGNyIbQGsOBd3a8TiJYknQSUiZhh0twnzqlmgsTBXrX68N6mLiE6RjbHY4z9zDQfIurjhFtadZqHGdr-tp5SN5NO0YVvWOGZUPRLbhOj5gAg6PAaRMd9hZB_14Ho9q-6Shr0SqUlIp4Hah6WcmrGqxcYJ6Vk'
  }
];

export function Treatments() {
  return (
    <section id="treatments" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-10 md:px-16">
        <div className="text-center mb-20">
          <span className="text-label text-secondary mb-4 block">Our Offerings</span>
          <h2 className="text-4xl md:text-5xl font-serif text-primary">Signature Treatments</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {TREATMENTS.map((t, i) => (
            <motion.div 
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group"
            >
              <div className="overflow-hidden rounded-xl mb-8 shadow-soft">
                <img 
                  src={t.image} 
                  alt={t.name} 
                  className="w-full aspect-[3/4] object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="flex justify-between items-end mb-4">
                <h3 className="text-2xl font-serif text-primary">{t.name}</h3>
                <span className="text-[10px] tracking-widest uppercase bg-secondary/10 text-secondary px-3 py-1 rounded-full">{t.tag}</span>
              </div>
              <p className="text-primary/60 mb-8 italic leading-relaxed">{t.description}</p>
              <div className="pt-6 border-t border-primary/5 flex justify-between font-medium">
                <span className="text-label">{t.duration}</span>
                <span className="text-label text-accent">{t.price}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
