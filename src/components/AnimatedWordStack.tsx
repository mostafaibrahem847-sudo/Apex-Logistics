'use client';

import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './AnimatedWordStack.module.css';

gsap.registerPlugin(ScrollTrigger);

type AnimatedLine = {
  text: string;
  className?: string;
};

type AnimatedWordStackProps = {
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  lines: AnimatedLine[];
  triggerStart?: string;
};

export default function AnimatedWordStack({
  as: Tag = 'h2',
  className,
  lines,
  triggerStart = 'top 82%',
}: AnimatedWordStackProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);

  const preparedLines = useMemo(
    () =>
      lines.map((line) => ({
        ...line,
        words: line.text.split(' '),
      })),
    [lines]
  );

  useEffect(() => {
    if (!rootRef.current) return;

    const words = rootRef.current.querySelectorAll('[data-animated-word]');

    gsap.set(words, { opacity: 0, y: 0, rotateX: 0 });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          y: (index) => ((index as number) % 2 === 0 ? 120 : -120),
          opacity: 0,
          rotateX: (index) => ((index as number) % 2 === 0 ? -15 : 15),
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          ease: 'power4.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: rootRef.current,
            start: triggerStart,
            toggleActions: 'play none none none',
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [preparedLines, triggerStart]);

  return (
    <Tag ref={rootRef} className={className}>
      {preparedLines.map((line, lineIndex) => (
        <span
          key={`${line.text}-${lineIndex}`}
          className={`${styles.line} ${line.className ?? ''}`.trim()}
        >
          {line.words.map((word, wordIndex) => (
            <span key={`${word}-${wordIndex}`} className={styles.wordWrap}>
              <span data-animated-word className={styles.word}>
                {word}
              </span>
              {wordIndex < line.words.length - 1 ? ' ' : null}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
