'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TransitionLink from './TransitionLink';
import styles from './Footer.module.css';

gsap.registerPlugin(ScrollTrigger);

type FooterLink = {
  label: string;
  href?: string;
  external?: boolean;
};

const CASE_STUDY_PDF_PATH = '/Case%20study/APEX_Logistics_Case_Study.pdf';

const FOOTER_LINKS: Record<string, FooterLink[]> = {
  Services: [
    { label: 'Freight Shipping', href: '/freight-shipping' },
    { label: 'Warehousing', href: '/warehousing' },
    { label: 'Supply Chain', href: '/supply-chain' },
    { label: 'Last-Mile Delivery', href: '/last-mile-delivery' },
  ],
  Company: [
    { label: 'About Us', href: '/company/about-us' },
    { label: 'Careers', href: '/company/careers' },
    { label: 'Partners', href: '/company/partners' },
  ],
  Resources: [
    { label: 'Case Studies', href: CASE_STUDY_PDF_PATH, external: true },
    { label: 'Documentation', href: '/resources/documentation' },
    { label: 'API', href: '/resources/api' },
  ],
};

const TICKER_ITEMS = Array.from({ length: 8 }, () => 'APEX LOGISTICS');

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current?.children || [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className={styles.tickerBand} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {TICKER_ITEMS.map((item, index) => (
            <span key={`top-${index}`} className={styles.tickerItem}>
              {item}
            </span>
          ))}
          {TICKER_ITEMS.map((item, index) => (
            <span key={`top-duplicate-${index}`} className={styles.tickerItem}>
              {item}
            </span>
          ))}
        </div>
      </div>

      <div ref={contentRef} className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <svg
                width="36"
                height="36"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M24 4L44 14V34L24 44L4 34V14L24 4Z"
                  stroke="#C8B89A"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M24 4L44 14L24 24L4 14L24 4Z"
                  fill="rgba(200,184,154,0.1)"
                  stroke="#C8B89A"
                  strokeWidth="0.5"
                />
                <line x1="24" y1="24" x2="24" y2="44" stroke="#C8B89A" strokeWidth="1" />
                <circle cx="24" cy="24" r="3" fill="#C8B89A" />
              </svg>
              <div className={styles.logoText}>
                <span className={styles.logoName}>APEX</span>
                <span className={styles.logoSub}>LOGISTICS</span>
              </div>
            </div>
            <p className={styles.brandDesc}>
              Precision-engineered logistics for the modern world.
              Moving your business forward, one delivery at a time.
            </p>
          </div>

          <div className={styles.linksGrid}>
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category} className={styles.linkColumn}>
                <h4 className={styles.linkCategory}>{category}</h4>
                <ul className={styles.linkList}>
                  {links.map((link) => (
                    <li key={link.label}>
                      {link.href && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className={styles.linkItem}
                        >
                          {link.label}
                        </a>
                      ) : link.href ? (
                        <TransitionLink href={link.href} className={styles.linkItem}>
                          {link.label}
                        </TransitionLink>
                      ) : (
                        <span className={`${styles.linkItem} ${styles.linkItemDisabled}`}>
                          {link.label}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.divider} />

        <div className={`${styles.tickerBand} ${styles.tickerBandBottom}`} aria-hidden="true">
          <div className={styles.tickerTrack}>
            {TICKER_ITEMS.map((item, index) => (
              <span key={`bottom-${index}`} className={styles.tickerItem}>
                {item}
              </span>
            ))}
            {TICKER_ITEMS.map((item, index) => (
              <span key={`bottom-duplicate-${index}`} className={styles.tickerItem}>
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copyright}>
            © {new Date().getFullYear()} Apex Logistics. All rights reserved.
          </span>
          <div className={styles.socials}>
            <a href="#" className={styles.social} aria-label="LinkedIn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a href="#" className={styles.social} aria-label="Twitter">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
              </svg>
            </a>
            <a href="#" className={styles.social} aria-label="Instagram">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
