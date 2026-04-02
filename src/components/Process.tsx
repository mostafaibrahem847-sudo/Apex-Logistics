'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProcessContent } from '@/lib/service-page-content';
import styles from './Process.module.css';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_CONTENT: ProcessContent = {
  sectionLabel: 'How It Works',
  title: 'A Seamless',
  titleAccent: 'Process',
  steps: [
    {
      number: '01',
      title: 'Consultation',
      description:
        'We begin by understanding your unique logistics challenges, mapping your supply chain, and identifying optimization opportunities.',
    },
    {
      number: '02',
      title: 'Route Engineering',
      description:
        'Our algorithms design the optimal transportation routes, balancing speed, cost, and reliability across all available modes.',
    },
    {
      number: '03',
      title: 'Execution',
      description:
        'Seamless pickup, transit, and delivery with real-time visibility at every touchpoint. No surprises, only precision.',
    },
    {
      number: '04',
      title: 'Optimization',
      description:
        'Continuous improvement through data analytics, performance monitoring, and proactive adjustments to your logistics strategy.',
    },
  ],
};

type ProcessProps = {
  content?: ProcessContent;
};

export default function Process({ content = DEFAULT_CONTENT }: ProcessProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
      gsap.fromTo(
        headerRef.current?.children || [],
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Steps
      const steps = stepsRef.current?.children;
      if (steps) {
        Array.from(steps).forEach((step, i) => {
          gsap.fromTo(
            step,
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: step,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
              delay: i * 0.05,
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <div ref={headerRef} className={styles.header}>
          <span className="section-label">{content.sectionLabel}</span>
          <h2 className={styles.title}>
            {content.title} <br />
            <span className={styles.titleAccent}>{content.titleAccent}</span>
          </h2>
        </div>

        <div ref={stepsRef} className={styles.stepsGrid}>
          {content.steps.map((step, index) => (
            <div key={step.number} className={styles.step}>
              <div className={styles.stepLine}>
                <div className={styles.stepDot} />
                <div className={styles.stepConnector} />
              </div>
              <div className={styles.stepContent}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
