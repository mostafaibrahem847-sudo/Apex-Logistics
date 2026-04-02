'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ImageRevealContent } from '@/lib/service-page-content';
import styles from './ImageReveal.module.css';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_CONTENT: ImageRevealContent = {
  imageSrc: '/images/hero-bg.webp',
  imageAlt: 'Modern shipping port with cargo containers at golden hour',
  stats: [
    { value: '147+', label: 'Global Ports' },
    { value: '98.7%', label: 'On-Time Rate' },
    { value: '24/7', label: 'Live Tracking' },
  ],
};

type ImageRevealProps = {
  content?: ImageRevealContent;
};

export default function ImageReveal({ content = DEFAULT_CONTENT }: ImageRevealProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clip-path reveal from bottom to top
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: 'inset(100% 0 0 0)' },
        {
          clipPath: 'inset(0% 0 0 0)',
          duration: 1.4,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Image scale
      gsap.fromTo(
        imageRef.current,
        { scale: 1.3 },
        {
          scale: 1,
          duration: 1.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Parallax on image
      gsap.to(imageRef.current, {
        y: -80,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Caption fade up
      gsap.fromTo(
        captionRef.current?.children || [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: captionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div ref={imageWrapRef} className={styles.imageWrapper}>
          <img
            ref={imageRef}
            src={content.imageSrc}
            alt={content.imageAlt}
            className={styles.image}
          />
        </div>

        <div ref={captionRef} className={styles.caption}>
          <div className={styles.captionStat}>
            <span className={styles.statNumber}>{content.stats[0].value}</span>
            <span className={styles.statLabel}>{content.stats[0].label}</span>
          </div>
          <div className={styles.captionDivider} />
          <div className={styles.captionStat}>
            <span className={styles.statNumber}>{content.stats[1].value}</span>
            <span className={styles.statLabel}>{content.stats[1].label}</span>
          </div>
          <div className={styles.captionDivider} />
          <div className={styles.captionStat}>
            <span className={styles.statNumber}>{content.stats[2].value}</span>
            <span className={styles.statLabel}>{content.stats[2].label}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
