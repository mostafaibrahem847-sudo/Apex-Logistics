'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, type Variants } from 'framer-motion';
import type { ServicesSectionContent } from '@/lib/service-page-content';
import TransitionLink from './TransitionLink';
import styles from './Services.module.css';

gsap.registerPlugin(ScrollTrigger);

const titleContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const titleWordVariants: Variants = {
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

const DEFAULT_CONTENT: ServicesSectionContent = {
  sectionLabel: 'What We Do',
  titleLines: [
    { text: 'Precision at', accent: false },
    { text: 'Every Stage', accent: true },
  ],
  subtitle: 'Comprehensive logistics solutions engineered for the modern world.',
  cards: [
    {
      number: '01',
      title: 'Freight Shipping',
      description:
        'End-to-end freight solutions spanning ocean, air, and ground optimized for speed, cost, and environmental impact.',
      icon: 'freight',
    },
    {
      number: '02',
      title: 'Warehousing',
      description:
        'State-of-the-art storage facilities with real-time inventory tracking, climate control, and automated fulfillment systems.',
      icon: 'warehouse',
    },
    {
      number: '03',
      title: 'Supply Chain Optimization',
      description:
        'AI-powered analytics and route optimization that reduce transit times by up to 40% while minimizing operational costs.',
      icon: 'supply',
    },
    {
      number: '04',
      title: 'Last-Mile Delivery',
      description:
        'Hyper-efficient final stretch delivery with real-time tracking, flexible scheduling, and guaranteed delivery windows.',
      icon: 'delivery',
    },
  ],
};

const ICONS = {
  freight: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <path d="M4 24L16 4L28 24H4Z" stroke="currentColor" strokeWidth="1.2" />
      <line x1="16" y1="10" x2="16" y2="18" stroke="currentColor" strokeWidth="1" />
      <circle cx="16" cy="21" r="1" fill="currentColor" />
    </svg>
  ),
  warehouse: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <rect x="4" y="12" width="24" height="16" stroke="currentColor" strokeWidth="1.2" />
      <path d="M4 12L16 4L28 12" stroke="currentColor" strokeWidth="1.2" />
      <rect x="12" y="20" width="8" height="8" stroke="currentColor" strokeWidth="1" />
    </svg>
  ),
  supply: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="8" cy="24" r="3" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="8" r="3" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="24" cy="24" r="3" stroke="currentColor" strokeWidth="1.2" />
      <line x1="10.5" y1="22.5" x2="21.5" y2="9.5" stroke="currentColor" strokeWidth="1" />
      <line x1="10.5" y1="24" x2="21.5" y2="24" stroke="currentColor" strokeWidth="1" />
    </svg>
  ),
  delivery: (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="14" r="6" stroke="currentColor" strokeWidth="1.2" />
      <path d="M16 28L8 18H24L16 28Z" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="16" cy="14" r="2" fill="currentColor" />
    </svg>
  ),
};

const SERVICE_HREFS = {
  freight: '/freight-shipping',
  warehouse: '/warehousing',
  supply: '/supply-chain',
  delivery: '/last-mile-delivery',
};

type ServicesProps = {
  content?: ServicesSectionContent;
};

export default function Services({ content = DEFAULT_CONTENT }: ServicesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current?.querySelectorAll('[data-header-fade]') || [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      const cards = cardsRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div ref={headerRef} className={styles.header}>
          <span className="section-label" data-header-fade>
            {content.sectionLabel}
          </span>
          <motion.h2
            className={styles.title}
            variants={titleContainerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            {content.titleLines.map((line) => (
              <span
                key={line.text}
                className={`${styles.titleLine} ${line.accent ? styles.titleAccent : ''}`}
              >
                {line.text.split('').map((char, index) => (
                  <span
                    key={`${line.text}-${char}-${index}`}
                    className={`${styles.titleMask} overflow-hidden inline-flex`}
                  >
                    <motion.span className={styles.titleWord} variants={titleWordVariants}>
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </motion.h2>
          <p className={styles.subtitle} data-header-fade>
            {content.subtitle}
          </p>
        </div>

        <div ref={cardsRef} className={styles.grid}>
          {content.cards.map((service) => (
            <TransitionLink key={service.number} href={SERVICE_HREFS[service.icon]} className={styles.card}>
              <div className={styles.cardTop}>
                <span className={styles.cardNumber}>{service.number}</span>
                <div className={styles.cardIcon}>{ICONS[service.icon]}</div>
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDesc}>{service.description}</p>
              <div className={styles.cardLine} />
            </TransitionLink>
          ))}
        </div>
      </div>
    </section>
  );
}
