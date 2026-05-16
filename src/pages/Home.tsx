/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from '../components/home/Hero';
import { Philosophy } from '../components/home/Philosophy';
import { Treatments } from '../components/home/Treatments';
import { Healers } from '../components/home/Healers';
import { Testimonials } from '../components/home/Testimonials';
import { CTA } from '../components/home/CTA';

export default function Home() {
  return (
    <main>
      <Hero />
      <Philosophy />
      <Treatments />
      <Healers />
      <Testimonials />
      <CTA />
    </main>
  );
}
