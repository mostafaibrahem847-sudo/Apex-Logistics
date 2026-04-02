'use client';

import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion';
import type {
  HorizontalScrollCardContent,
  HorizontalScrollContent,
} from '@/lib/service-page-content';
import styles from './HorizontalScroll.module.css';

const DEFAULT_CONTENT: HorizontalScrollContent = {
  sectionLabel: 'Global Network',
  title: 'Our Routes',
  typeLabel: 'Type',
  durationLabel: 'Duration',
  cards: [
    {
      id: '01',
      route: 'Shanghai -> Rotterdam',
      type: 'Ocean Freight',
      duration: '28 Days',
      image: '/images/shanghai-rotterdam.webp',
      description:
        "The world's busiest trade lane connecting Asia's manufacturing powerhouse to Europe's largest port.",
    },
    {
      id: '02',
      route: 'Dubai -> New York',
      type: 'Air Freight',
      duration: '14 Hours',
      image: '/images/dubai-new-york.webp',
      description:
        'Express air cargo connecting the Middle East hub to the Americas with premium handling.',
    },
    {
      id: '03',
      route: 'Sao Paulo -> Lagos',
      type: 'Multi-Modal',
      duration: '18 Days',
      image: '/images/sao-paulo-lagos.webp',
      description:
        'South-South corridor bridging emerging markets with integrated ocean and road solutions.',
    },
    {
      id: '04',
      route: 'Singapore -> Sydney',
      type: 'Ocean Freight',
      duration: '12 Days',
      image: '/images/singapore-sydney.webp',
      description:
        'Asia-Pacific express service with guaranteed sailing schedules and priority unloading.',
    },
    {
      id: '05',
      route: 'Cairo, Egypt -> Jeddah, Saudi Arabia',
      type: 'Road Freight',
      duration: '4 Days',
      image: '/images/cairo-jeddah.webp',
      description:
        'A high-frequency regional lane linking Egypt to Saudi Arabia for retail, industrial, and time-sensitive cargo.',
    },
    {
      id: '06',
      route: 'Alexandria, Egypt -> Dubai, UAE',
      type: 'Ocean Freight',
      duration: '7 Days',
      image: '/images/alexandria-dubai.webp',
      description:
        'Mediterranean-to-Gulf shipping corridor designed for stable schedules, customs coordination, and port-side handling.',
    },
    {
      id: '07',
      route: 'Riyadh, Saudi Arabia -> Muscat, Oman',
      type: 'Ground Logistics',
      duration: '3 Days',
      image: '/images/riyadh-muscat.webp',
      description:
        'A GCC distribution route optimized for cross-border fulfillment, bonded cargo movement, and fast retail replenishment.',
    },
    {
      id: '08',
      route: 'Casablanca, Morocco -> Amman, Jordan',
      type: 'Multi-Modal',
      duration: '9 Days',
      image: '/images/casablanca-amman.webp',
      description:
        'A flexible North Africa to Levant corridor combining air and ground coordination for dependable regional delivery.',
    },
  ],
};

const headerVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

type HorizontalScrollProps = {
  content?: HorizontalScrollContent;
};

type RouteShowcaseCardProps = {
  index: number;
  route: HorizontalScrollCardContent;
  typeLabel: string;
  durationLabel: string;
};

function splitRoute(route: string) {
  const parts = route.split('->').map((segment) => segment.trim());

  if (parts.length !== 2) {
    return null;
  }

  return {
    origin: parts[0],
    destination: parts[1],
  };
}

function RouteShowcaseCard({
  index,
  route,
  typeLabel,
  durationLabel,
}: RouteShowcaseCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start end', 'end start'],
  });

  const routeParts = splitRoute(route.route);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.12, 0.52, 0.68, 0.82],
    shouldReduceMotion ? [1, 1, 1, 1, 1] : [0, 1, 1, 0.22, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 0.14, 0.52, 0.82],
    shouldReduceMotion ? [0, 0, 0, 0] : [96, 0, 0, -72]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 0.14, 0.52, 0.82],
    shouldReduceMotion ? [1, 1, 1, 1] : [0.965, 1, 1, 0.86]
  );
  const imageScale = useTransform(
    scrollYProgress,
    [0, 0.28, 1],
    shouldReduceMotion ? [1, 1, 1] : [1.12, 1, 1.03]
  );

  return (
    <div ref={wrapperRef} className={styles.cardWrapper} style={{ zIndex: index + 1 }}>
      <motion.article className={styles.card} style={{ opacity, y, scale }}>
        <div className={styles.cardContent}>
          <span className={styles.cardId}>{route.id}</span>

          <h3 className={styles.cardRoute}>
            {routeParts ? (
              <>
                <span className={styles.routeOrigin}>{routeParts.origin}</span>
                <span className={styles.routeArrow}>&rarr;</span>
                <span className={styles.routeDestination}>{routeParts.destination}</span>
              </>
            ) : (
              route.route
            )}
          </h3>

          <div className={styles.cardTags}>
            <div className={styles.cardTag}>
              <span className={styles.tagLabel}>{typeLabel}</span>
              <span className={styles.tagValue}>{route.type}</span>
            </div>
            <div className={styles.cardTag}>
              <span className={styles.tagLabel}>{durationLabel}</span>
              <span className={styles.tagValue}>{route.duration}</span>
            </div>
          </div>

          <p className={styles.cardDescription}>{route.description}</p>
        </div>

        <div className={styles.cardVisual}>
          <motion.div className={styles.cardImage} style={{ scale: imageScale }}>
            <img src={route.image} alt={route.route} />
          </motion.div>
        </div>
      </motion.article>
    </div>
  );
}

export default function HorizontalScroll({
  content = DEFAULT_CONTENT,
}: HorizontalScrollProps) {
  return (
    <section id="network" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.header}
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <span className="section-label">{content.sectionLabel}</span>
          <h2 className={styles.title}>{content.title}</h2>
        </motion.div>

        <div className={styles.cardsStack}>
          {content.cards.map((route, index) => (
            <RouteShowcaseCard
              key={route.id}
              index={index}
              route={route}
              typeLabel={content.typeLabel}
              durationLabel={content.durationLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
