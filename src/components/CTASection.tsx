'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { CTAContent } from '@/lib/service-page-content';
import styles from './CTASection.module.css';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_CONTENT: CTAContent = {
  sectionLabel: 'Get Started',
  title: 'Ready to Move',
  titleAccent: 'Forward?',
  subtitle:
    "Let's engineer a logistics solution as ambitious as your business. Connect with our team to start the conversation.",
  primaryButtonText: 'Contact Us',
  secondaryButtonText: 'View Case Studies',
};

const CASE_STUDY_PDF_PATH = '/Case%20study/APEX_Logistics_Case_Study.pdf';

type CTASectionProps = {
  content?: CTAContent;
};

export default function CTASection({ content = DEFAULT_CONTENT }: CTASectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.children || [],
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className={styles.section}>
      <div ref={contentRef} className={styles.content}>
        <span className="section-label">{content.sectionLabel}</span>
        <h2 className={styles.title}>
          {content.title}<br />
          <span className={styles.titleAccent}>{content.titleAccent}</span>
        </h2>
        <p className={styles.subtitle}>{content.subtitle}</p>
        <div className={styles.buttons}>
          <button className="btn btn-accent">
            <span>{content.primaryButtonText}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M1 8H15M15 8L8 1M15 8L8 15"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
          <a
            href={CASE_STUDY_PDF_PATH}
            target="_blank"
            rel="noreferrer"
            className="btn btn-light"
          >
            <span>{content.secondaryButtonText}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
