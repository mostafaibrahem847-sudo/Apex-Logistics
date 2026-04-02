'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './Preloader.module.css';

interface PreloaderProps {
  isReady: boolean;
  onComplete: () => void;
}

export default function Preloader({ isReady, onComplete }: PreloaderProps) {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const introCompletedRef = useRef(false);
  const exitStartedRef = useRef(false);
  const counterStateRef = useRef({ value: 0 });
  const readyRef = useRef(isReady);
  const [counter, setCounter] = useState(0);

  const finishPreloader = useCallback(() => {
    if (
      exitStartedRef.current ||
      !preloaderRef.current ||
      !progressRef.current ||
      !counterRef.current
    ) {
      return;
    }

    exitStartedRef.current = true;
    gsap.killTweensOf(counterStateRef.current);
    gsap.killTweensOf(progressRef.current);

    const tl = gsap.timeline({
      onComplete: () => {
        onComplete();
      },
    });

    tl.to(
      counterStateRef.current,
      {
        value: 100,
        duration: 0.35,
        ease: 'power2.out',
        onUpdate: () => {
          setCounter(Math.floor(counterStateRef.current.value));
        },
      },
      0
    );

    tl.to(
      progressRef.current,
      {
        scaleX: 1,
        duration: 0.35,
        ease: 'power2.out',
      },
      0
    );

    tl.to(
      [logoRef.current, counterRef.current, progressRef.current.parentElement],
      {
        opacity: 0,
        y: -30,
        duration: 0.5,
        ease: 'power3.in',
        stagger: 0.05,
      },
      '+=0.1'
    );

    tl.to(
      preloaderRef.current,
      {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
      },
      '+=0.05'
    );
  }, [onComplete]);

  useEffect(() => {
    readyRef.current = isReady;

    if (isReady && introCompletedRef.current) {
      finishPreloader();
    }
  }, [finishPreloader, isReady]);

  useEffect(() => {
    const preloaderElement = preloaderRef.current;
    const logoElement = logoRef.current;
    const progressElement = progressRef.current;
    const counterElement = counterRef.current;
    const counterState = counterStateRef.current;

    introCompletedRef.current = false;
    exitStartedRef.current = false;
    counterState.value = 0;
    gsap.set(progressElement, { scaleX: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        introCompletedRef.current = true;

        if (readyRef.current) {
          finishPreloader();
        }
      },
    });

    tl.to(counterState, {
      value: 92,
      duration: 2.2,
      ease: 'power2.inOut',
      onUpdate: () => {
        setCounter(Math.floor(counterState.value));
      },
    });

    tl.to(
      progressElement,
      {
        scaleX: 0.92,
        duration: 2.2,
        ease: 'power2.inOut',
      },
      0
    );

    tl.fromTo(
      logoElement,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      0
    );

    return () => {
      tl.kill();
      gsap.killTweensOf(counterState);
      gsap.killTweensOf([
        logoElement,
        progressElement,
        counterElement,
        preloaderElement,
      ]);
    };
  }, [finishPreloader]);

  return (
    <div ref={preloaderRef} className={styles.preloader} data-apex-preloader="active">
      <div className={styles.content}>
        <div ref={logoRef} className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg
              width="48"
              height="48"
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
          </div>
          <span className={styles.logoText}>APEX</span>
          <span className={styles.logoSub}>LOGISTICS</span>
        </div>

        <div className={styles.progressWrapper}>
          <div ref={progressRef} className={styles.progressBar} />
        </div>

        <span ref={counterRef} className={styles.counter}>
          {String(counter).padStart(3, '0')}
        </span>
      </div>
    </div>
  );
}
