'use client';

import { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import {
  ACTIVE_PRELOADER_SELECTOR,
  ACTIVE_TRANSITION_SELECTOR,
  SCREEN_READY_EVENT,
} from '@/lib/page-media';
import styles from './AnimatedCharacterHeading.module.css';

type AnimatedCharacterLine = {
  text: string;
  className?: string;
};

type AnimatedCharacterHeadingProps = {
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  lines: AnimatedCharacterLine[];
};

export default function AnimatedCharacterHeading({
  as: Tag = 'h2',
  className,
  lines,
}: AnimatedCharacterHeadingProps) {
  const rootRef = useRef<HTMLHeadingElement>(null);
  const hasPlayedRef = useRef(false);

  const preparedLines = useMemo(
    () =>
      lines.map((line) => ({
        ...line,
        characters: line.text.split(''),
      })),
    [lines]
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const characters = root.querySelectorAll<HTMLElement>('[data-animated-char]');
    if (characters.length === 0) return;

    gsap.set(characters, { yPercent: 120 });

    const playAnimation = () => {
      if (hasPlayedRef.current) return;

      hasPlayedRef.current = true;
      gsap.to(characters, {
        yPercent: 0,
        duration: 0.8,
        ease: 'power4.out',
        stagger: 0.035,
      });
    };

    const handleScreenReady = () => {
      requestAnimationFrame(() => {
        playAnimation();
      });
    };

    window.addEventListener(SCREEN_READY_EVENT, handleScreenReady);

    if (
      !document.querySelector(ACTIVE_PRELOADER_SELECTOR) &&
      !document.querySelector(ACTIVE_TRANSITION_SELECTOR)
    ) {
      handleScreenReady();
    }

    return () => {
      window.removeEventListener(SCREEN_READY_EVENT, handleScreenReady);
      gsap.killTweensOf(characters);
    };
  }, [preparedLines]);

  return (
    <Tag ref={rootRef} className={className}>
      {preparedLines.map((line, lineIndex) => (
        <span
          key={`${line.text}-${lineIndex}`}
          className={`${styles.line} ${line.className ?? ''}`.trim()}
        >
          {line.characters.map((character, index) => (
            <span key={`${line.text}-${index}`} className={styles.charMask}>
              <span data-animated-char className={styles.char}>
                {character === ' ' ? '\u00A0' : character}
              </span>
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
