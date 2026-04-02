'use client';

import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import IntroStatement from '@/components/IntroStatement';
import Services from '@/components/Services';
import ImageReveal from '@/components/ImageReveal';
import HorizontalScroll from '@/components/HorizontalScroll';
import TextMask from '@/components/TextMask';
import Process from '@/components/Process';
import About from '@/components/About';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <IntroStatement />
        <Services />
        <TextMask />
        <ImageReveal />
        <HorizontalScroll />
        <Process />
        <About />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
