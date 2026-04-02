'use client';

import { useId, useMemo, useRef } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
} from 'framer-motion';
import { NETWORK_VIDEO_URL } from '@/lib/video-sources';
import styles from './TextMask.module.css';

const lineVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.065,
    },
  },
};

const letterVariants: Variants = {
  hidden: {
    y: '120%',
  },
  visible: {
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.19, 1, 0.22, 1],
    },
  },
};

type LetterSpec = {
  x: number;
  clipWidth: number;
  clipHeight: number;
  clipId: string;
};

function buildLetterSpecs(
  textLength: number,
  clipWidth: number,
  clipHeight: number,
  count: number,
  clipPrefix: string
): LetterSpec[] {
  const leftEdge = 50 - textLength / 2;
  const segment = textLength / count;

  return Array.from({ length: count }, (_, index) => ({
    x: leftEdge + segment * (index + 0.5),
    clipWidth,
    clipHeight,
    clipId: `${clipPrefix}-${index}`,
  }));
}

type RowSpec = {
  text: string;
  y: number;
  fontSize: number;
  textLength: number;
  letters: LetterSpec[];
  className: string;
};

export default function TextMask() {
  const sectionRef = useRef<HTMLElement>(null);
  const maskId = useId().replace(/:/g, '');
  const shouldReduceMotion = useReducedMotion();
  const isInView = useInView(sectionRef, { once: true, margin: '-10% 0px' });

  const topLetters = useMemo(
    () => buildLetterSpecs(92, 19.5, 34, 6, `top-${maskId}`),
    [maskId]
  );
  const bottomLetters = useMemo(
    () => buildLetterSpecs(94, 13.2, 27, 9, `bottom-${maskId}`),
    [maskId]
  );

  const rows: RowSpec[] = useMemo(
    () => [
      {
        text: 'GLOBAL',
        y: 34,
        fontSize: 31,
        textLength: 92,
        letters: topLetters,
        className: styles.topLine,
      },
      {
        text: 'CONNECTED',
        y: 67,
        fontSize: 24,
        textLength: 94,
        letters: bottomLetters,
        className: styles.bottomLine,
      },
    ],
    [bottomLetters, topLetters]
  );

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const maskScale = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    shouldReduceMotion ? [1, 1.05, 1.1] : [1, 4, 80]
  );

  const overlayOpacity = useTransform(scrollYProgress, [0, 0.9, 1], [1, 1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1.16, 1]);

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="global-connected-heading">
      <h2 id="global-connected-heading" className={styles.srOnly}>
        Global Connected
      </h2>

      <div className={styles.stickyFrame}>
        <motion.video
          className={styles.backgroundVideo}
          style={{ scale: videoScale }}
          src={NETWORK_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          data-apex-await-loader="true"
          aria-hidden="true"
        />

        <motion.div
          className={styles.maskLayer}
          style={{
            opacity: overlayOpacity,
            scale: maskScale,
            transformOrigin: '42.5% 20%',
          }}
        >
          <svg
            className={styles.maskSvg}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ width: '100%', height: '100%' }}
          >
            <defs>
              <mask
                id={maskId}
                x="0"
                y="0"
                width="100"
                height="100"
                maskUnits="userSpaceOnUse"
                maskContentUnits="userSpaceOnUse"
              >
                <rect width="100" height="100" className={styles.maskBase} />

                {rows.flatMap((row) =>
                  row.letters.map((letter) => (
                    <clipPath key={letter.clipId} id={letter.clipId}>
                      <rect
                        x={letter.x - letter.clipWidth / 2}
                        y={row.y - letter.clipHeight}
                        width={letter.clipWidth}
                        height={letter.clipHeight + 7}
                      />
                    </clipPath>
                  ))
                )}

                <motion.g className={styles.maskGroup}>
                  {rows.map((row) => (
                    <motion.g
                      key={row.text}
                      variants={lineVariants}
                      initial="hidden"
                      animate={isInView ? 'visible' : 'hidden'}
                    >
                      {row.letters.map((letter, index) => (
                        <motion.g
                          key={`${row.text}-${index}`}
                          clipPath={`url(#${letter.clipId})`}
                          variants={letterVariants}
                        >
                          <text
                            x="50"
                            y={row.y}
                            textLength={row.textLength}
                            lengthAdjust="spacingAndGlyphs"
                            className={`${styles.maskText} ${row.className}`}
                            style={{ fontSize: `${row.fontSize}px` }}
                          >
                            {row.text}
                          </text>
                        </motion.g>
                      ))}
                    </motion.g>
                  ))}
                </motion.g>
              </mask>
            </defs>

            <rect width="100" height="100" className={styles.overlayFill} mask={`url(#${maskId})`} />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
