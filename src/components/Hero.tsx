'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import AnimatedCharacterHeading from '@/components/AnimatedCharacterHeading';
import type { HeroContent } from '@/lib/service-page-content';
import {
  ACTIVE_PRELOADER_SELECTOR,
  ACTIVE_TRANSITION_SELECTOR,
  SCREEN_READY_EVENT,
} from '@/lib/page-media';
import { HOME_HERO_VIDEO_URL } from '@/lib/video-sources';
import styles from './Hero.module.css';

const DEFAULT_CONTENT: HeroContent = {
  label: 'Global Logistics Solutions',
  title: 'Moving The World Forward',
  subtitle:
    'Precision-engineered supply chain solutions connecting every corner of the globe with speed, reliability, and intelligence.',
  ctaText: 'Explore Our Services',
  ctaTarget: '#services',
  backgroundVideoSrc: HOME_HERO_VIDEO_URL,
};

type HeroProps = {
  content?: HeroContent;
};

export default function Hero({ content = DEFAULT_CONTENT }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const hasPlayedRef = useRef(false);
  const titleLines =
    content.title === DEFAULT_CONTENT.title ? ['Moving The', 'World Forward'] : [content.title];

  useEffect(() => {
    const subElement = subRef.current;
    const ctaElement = ctaRef.current;
    const bgElement = bgRef.current;

    gsap.set(subElement, { y: 40, opacity: 0 });
    gsap.set(ctaElement, { y: 30, opacity: 0 });
    gsap.set(bgElement, { scale: 1.15, opacity: 0 });

    const playEntrance = () => {
      if (hasPlayedRef.current) return;

      hasPlayedRef.current = true;

      const tl = gsap.timeline();
      tl.to(bgElement, {
        scale: 1,
        opacity: 0.35,
        duration: 2,
        ease: 'power2.out',
      });
      tl.to(
        subElement,
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=1.2'
      );
      tl.to(
        ctaElement,
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      );
    };

    const handleScreenReady = () => {
      requestAnimationFrame(() => {
        playEntrance();
      });
    };

    window.addEventListener(SCREEN_READY_EVENT, handleScreenReady);

    if (
      !document.querySelector(ACTIVE_PRELOADER_SELECTOR) &&
      !document.querySelector(ACTIVE_TRANSITION_SELECTOR)
    ) {
      handleScreenReady();
    }

    return () => {
      window.removeEventListener(SCREEN_READY_EVENT, handleScreenReady);
      gsap.killTweensOf([subElement, ctaElement, bgElement]);
    };
  }, []);

  useEffect(() => {
    gsap.to(bgRef.current, {
      y: 200,
      ease: 'none',
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, []);

  const scrollToTarget = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.querySelector(content.ctaTarget);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" ref={sectionRef} className={styles.hero}>
      <div ref={bgRef} className={styles.background}>
        <video
          className={styles.backgroundMedia}
          src={content.backgroundVideoSrc ?? DEFAULT_CONTENT.backgroundVideoSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          data-apex-await-loader="true"
          aria-hidden="true"
        />
      </div>

      <div className={styles.overlay} />
      <div className={styles.bottomFade} />

      <div className={styles.content}>
        <div className={styles.labelRow}>
          <span className={styles.label}>{content.label}</span>
        </div>

        <AnimatedCharacterHeading
          as="h1"
          className={styles.headline}
          lines={titleLines.map((line) => ({ text: line }))}
        />

        <p ref={subRef} className={styles.subheadline} style={{ opacity: 0 }}>
          {content.subtitle}
        </p>

        <div ref={ctaRef} className={styles.cta} style={{ opacity: 0 }}>
          <button className="btn btn-accent" onClick={scrollToTarget}>
            <span>{content.ctaText}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M1 8H15M15 8L8 1M15 8L8 15"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
