'use client';

import { motion, type Variants } from 'framer-motion';
import type { IntroStatementContent } from '@/lib/service-page-content';
import styles from './IntroStatement.module.css';

const DEFAULT_CONTENT: IntroStatementContent = {
  statement:
    "We don't just ship packages. We engineer movement - orchestrating a symphony of routes, vehicles, and technology to ensure every delivery arrives with precision and purpose. From first mile to final destination, we redefine what logistics can be.",
};

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const maskVariants: Variants = {
  hidden: {},
  visible: {},
};

const wordVariants: Variants = {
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

type IntroStatementProps = {
  content?: IntroStatementContent;
};

export default function IntroStatement({ content = DEFAULT_CONTENT }: IntroStatementProps) {
  const words = content.statement.split(' ');

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.accentLine}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
        />

        <motion.p
          className={styles.statement}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {words.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              className={`${styles.mask} overflow-hidden inline-flex`}
              variants={maskVariants}
            >
              <motion.span className={styles.word} variants={wordVariants}>
                {word}
              </motion.span>
              {index < words.length - 1 ? (
                <span className={styles.space} aria-hidden="true">
                  &nbsp;
                </span>
              ) : null}
            </motion.span>
          ))}
        </motion.p>
      </div>
    </section>
  );
}
