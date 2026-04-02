'use client';

import { useEffect, useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { AboutContent } from '@/lib/service-page-content';
import styles from './About.module.css';

gsap.registerPlugin(ScrollTrigger);

const quoteContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.035,
    },
  },
};

const quoteCharacterVariants: Variants = {
  hidden: {
    y: '120%',
  },
  visible: {
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

const DEFAULT_CONTENT: AboutContent = {
  sectionLabel: 'About Apex',
  quoteSegments: [
    {
      text: "We believe the future of logistics is not about moving things faster - it's about moving them ",
      accent: false,
    },
    {
      text: 'smarter',
      accent: true,
    },
    {
      text: '.',
      accent: false,
    },
  ],
  titleLines: ['Built for the', 'Modern Era'],
  paragraphs: [
    'Founded in 2019, Apex Logistics emerged from a simple observation: the world\'s supply chains were built for a different era. We set out to reimagine logistics from the ground up - combining cutting-edge technology with deep operational expertise.',
    'Today, we serve over 2,000 businesses across 60 countries, delivering not just packages, but confidence. Our platform processes millions of data points daily to optimize every mile, every route, every delivery.',
  ],
  imageSrc: '/images/warehouse.webp',
  imageAlt: 'Modern automated warehouse facility',
  stats: [
    { value: '60+', label: 'Countries' },
    { value: '2K+', label: 'Clients' },
    { value: '15M', label: 'Deliveries/Year' },
  ],
};

type AboutProps = {
  content?: AboutContent;
};

export default function About({ content = DEFAULT_CONTENT }: AboutProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLQuoteElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.querySelectorAll('[data-content-fade]'),
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { clipPath: 'inset(0 100% 0 0)' },
          {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.4,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: imageRef.current,
              start: 'top 70%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div className={styles.quoteBlock}>
          <blockquote ref={quoteRef} className={styles.quote}>
            <span className={styles.quoteAccent}>&ldquo;</span>
            <motion.p
              className={styles.quoteText}
              variants={quoteContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {content.quoteSegments.map((segment) => (
                <span
                  key={`${segment.text}-${segment.accent ? 'accent' : 'base'}`}
                  className={segment.accent ? styles.quoteAccentWord : undefined}
                >
                  {segment.text.split('').map((char, index) => (
                    <span
                      key={`${segment.text}-${index}`}
                      className={`${styles.quoteMask} overflow-hidden inline-flex`}
                    >
                      <motion.span className={styles.quoteChar} variants={quoteCharacterVariants}>
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    </span>
                  ))}
                </span>
              ))}
            </motion.p>
          </blockquote>
        </div>

        <div className={styles.grid}>
          <div ref={imageRef} className={styles.aboutImage}>
            <img src={content.imageSrc} alt={content.imageAlt} />
          </div>

          <div ref={contentRef} className={styles.aboutContent}>
            <span className="section-label" data-content-fade>
              {content.sectionLabel}
            </span>
            <motion.h2
              className={styles.aboutTitle}
              variants={quoteContainerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {content.titleLines.map((line) => (
                <span key={line} className={styles.aboutTitleLine}>
                  {line.split('').map((char, index) => (
                    <span
                      key={`${line}-${index}`}
                      className={`${styles.aboutTitleMask} overflow-hidden inline-flex`}
                    >
                      <motion.span className={styles.aboutTitleChar} variants={quoteCharacterVariants}>
                        {char === ' ' ? '\u00A0' : char}
                      </motion.span>
                    </span>
                  ))}
                </span>
              ))}
            </motion.h2>
            <p className={styles.aboutText} data-content-fade>
              {content.paragraphs[0]}
            </p>
            <p className={styles.aboutText} data-content-fade>
              {content.paragraphs[1]}
            </p>
            <div className={styles.stats} data-content-fade>
              <div className={styles.stat}>
                <span className={styles.statValue}>{content.stats[0].value}</span>
                <span className={styles.statLabel}>{content.stats[0].label}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>{content.stats[1].value}</span>
                <span className={styles.statLabel}>{content.stats[1].label}</span>
              </div>
              <div className={styles.stat}>
                <span className={styles.statValue}>{content.stats[2].value}</span>
                <span className={styles.statLabel}>{content.stats[2].label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
