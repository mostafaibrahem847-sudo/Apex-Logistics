'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import { PAGE_MEDIA_READY_EVENT, SCREEN_READY_EVENT } from '@/lib/page-media';
import styles from './PageTransition.module.css';

const LOADER_DURATION_SECONDS = 2.2;
const OPENING_LOADER_KEY = 'apex-opening-loader-seen';

function isModifiedClick(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

function shouldHandleNavigation(anchor: HTMLAnchorElement, currentUrl: URL) {
  const href = anchor.getAttribute('href');

  if (
    !href ||
    href.startsWith('#') ||
    href.startsWith('mailto:') ||
    href.startsWith('tel:') ||
    anchor.target === '_blank' ||
    anchor.hasAttribute('download') ||
    anchor.dataset.transition === 'false'
  ) {
    return null;
  }

  const targetUrl = new URL(anchor.href, window.location.href);

  if (targetUrl.origin !== currentUrl.origin) {
    return null;
  }

  if (targetUrl.pathname === currentUrl.pathname && targetUrl.search === currentUrl.search) {
    return null;
  }

  return `${targetUrl.pathname}${targetUrl.search}${targetUrl.hash}`;
}

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const overlayRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const pendingPathRef = useRef<string | null>(null);
  const targetPathnameRef = useRef<string | null>(null);
  const counterStateRef = useRef({ value: 0 });
  const introCompletedRef = useRef(false);
  const hideStartedRef = useRef(false);
  const [counter, setCounter] = useState(0);

  const finalizeTransition = useCallback(() => {
    if (
      hideStartedRef.current ||
      !overlayRef.current ||
      !contentRef.current ||
      !progressRef.current
    ) {
      return;
    }

    hideStartedRef.current = true;
    gsap.killTweensOf([overlayRef.current, contentRef.current, progressRef.current]);
    gsap.killTweensOf(counterStateRef.current);

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.set(overlayRef.current, { autoAlpha: 0, yPercent: 0 });
        overlayRef.current?.setAttribute('data-apex-transition-active', 'false');
        setCounter(0);
        pendingPathRef.current = null;
        targetPathnameRef.current = null;
        introCompletedRef.current = false;
        hideStartedRef.current = false;
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            window.dispatchEvent(new CustomEvent(SCREEN_READY_EVENT));
          });
        });
      },
    });

    tl.to(
      counterStateRef.current,
      {
        value: 100,
        duration: 0.35,
        ease: 'power2.out',
        onUpdate: () => setCounter(Math.floor(counterStateRef.current.value)),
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
      contentRef.current,
      {
        opacity: 0,
        y: -24,
        duration: 0.5,
        ease: 'power3.in',
      },
      '+=0.08'
    );

    tl.to(
      overlayRef.current,
      {
        yPercent: -100,
        duration: 1,
        ease: 'power4.inOut',
      },
      '+=0.08'
    );
  }, []);

  const startTransition = useCallback(
    (targetHref: string) => {
      if (!overlayRef.current || !contentRef.current || !progressRef.current) {
        router.push(targetHref);
        return;
      }

      if (pendingPathRef.current === targetHref) {
        return;
      }

      const targetUrl = new URL(targetHref, window.location.href);
      pendingPathRef.current = targetHref;
      targetPathnameRef.current = targetUrl.pathname;
      introCompletedRef.current = false;
      hideStartedRef.current = false;
      counterStateRef.current.value = 0;
      setCounter(0);
      overlayRef.current?.setAttribute('data-apex-transition-active', 'true');
      gsap.killTweensOf([overlayRef.current, contentRef.current, progressRef.current]);
      gsap.killTweensOf(counterStateRef.current);

      const tl = gsap.timeline();

      tl.set(overlayRef.current, { autoAlpha: 1, yPercent: 0 });
      tl.set(contentRef.current, { opacity: 0, y: 20 });
      tl.set(progressRef.current, { scaleX: 0 });
      tl.to(
        contentRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        0
      );
      tl.to(
        counterStateRef.current,
        {
          value: 92,
          duration: LOADER_DURATION_SECONDS,
          ease: 'power2.inOut',
          onUpdate: () => setCounter(Math.floor(counterStateRef.current.value)),
        },
        0
      );
      tl.to(
        progressRef.current,
        {
          scaleX: 0.92,
          duration: LOADER_DURATION_SECONDS,
          ease: 'power2.inOut',
        },
        '<'
      );
      tl.call(
        () => {
          introCompletedRef.current = true;
          window.sessionStorage.setItem(OPENING_LOADER_KEY, 'true');
          router.push(targetHref);
        },
        undefined,
        LOADER_DURATION_SECONDS
      );
    },
    [router]
  );

  useEffect(() => {
    gsap.set(overlayRef.current, { autoAlpha: 0, yPercent: 0 });
    gsap.set(contentRef.current, { opacity: 0, y: 20 });
    gsap.set(progressRef.current, { scaleX: 0 });
    overlayRef.current?.setAttribute('data-apex-transition-active', 'false');
  }, []);

  useEffect(() => {
    const handlePageMediaReady = (event: Event) => {
      const eventPathname = (event as CustomEvent<{ pathname?: string }>).detail?.pathname;

      if (
        pendingPathRef.current &&
        introCompletedRef.current &&
        eventPathname &&
        eventPathname === targetPathnameRef.current &&
        pathname === targetPathnameRef.current
      ) {
        finalizeTransition();
      }
    };

    window.addEventListener(PAGE_MEDIA_READY_EVENT, handlePageMediaReady);

    return () => {
      window.removeEventListener(PAGE_MEDIA_READY_EVENT, handlePageMediaReady);
    };
  }, [finalizeTransition, pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || isModifiedClick(event)) {
        return;
      }

      const target = event.target as Element | null;
      const anchor = target?.closest('a');

      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }

      const targetHref = shouldHandleNavigation(anchor, new URL(window.location.href));

      if (!targetHref) {
        return;
      }

      event.preventDefault();
      startTransition(targetHref);
    };

    document.addEventListener('click', handleClick, true);

    return () => {
      document.removeEventListener('click', handleClick, true);
    };
  }, [startTransition]);

  useEffect(() => {
    const handleRequestedTransition = (event: Event) => {
      const targetHref = (event as CustomEvent<{ href?: string }>).detail?.href;

      if (targetHref) {
        startTransition(targetHref);
      }
    };

    window.addEventListener('apex:transition-navigate', handleRequestedTransition);

    return () => {
      window.removeEventListener('apex:transition-navigate', handleRequestedTransition);
    };
  }, [startTransition]);

  return (
    <>
      {children}
      <div
        ref={overlayRef}
        className={styles.overlay}
        aria-hidden="true"
        data-apex-transition-active="false"
      >
        <div ref={contentRef} className={styles.content}>
          <div className={styles.logoIcon}>
            <svg width="56" height="56" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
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
          <div className={styles.progressWrapper}>
            <div ref={progressRef} className={styles.progressBar} />
          </div>
          <span ref={counterRef} className={styles.counter}>
            {String(counter).padStart(3, '0')}
          </span>
        </div>
      </div>
    </>
  );
}
