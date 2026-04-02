'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Preloader from '@/components/Preloader';
import SmoothScroll from '@/components/SmoothScroll';
import {
  ACTIVE_TRANSITION_SELECTOR,
  PAGE_MEDIA_READY_EVENT,
  SCREEN_READY_EVENT,
  waitForPageMedia,
} from '@/lib/page-media';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(true);
  const [isReadyToClose, setIsReadyToClose] = useState(false);
  const isFirstLoadRef = useRef(true);
  const shouldUsePreloaderRef = useRef(true);

  useLayoutEffect(() => {
    const shouldUsePreloader =
      isFirstLoadRef.current ||
      !document.querySelector(ACTIVE_TRANSITION_SELECTOR);

    shouldUsePreloaderRef.current = shouldUsePreloader;

    if (shouldUsePreloader) {
      const frameId = window.requestAnimationFrame(() => {
        setIsLoading(true);
        setIsReadyToClose(false);
      });

      return () => {
        window.cancelAnimationFrame(frameId);
      };
    }
  }, [pathname]);

  useEffect(() => {
    let isCancelled = false;

    const prepareCurrentPage = async () => {
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            resolve();
          });
        });
      });

      await waitForPageMedia();

      if (isCancelled) return;

      window.dispatchEvent(
        new CustomEvent(PAGE_MEDIA_READY_EVENT, {
          detail: { pathname },
        })
      );

      if (shouldUsePreloaderRef.current) {
        setIsReadyToClose(true);
      }
    };

    prepareCurrentPage();
    isFirstLoadRef.current = false;

    return () => {
      isCancelled = true;
    };
  }, [pathname]);

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.dispatchEvent(new CustomEvent(SCREEN_READY_EVENT));
      });
    });
  }, []);

  return (
    <>
      {isLoading && (
        <Preloader
          isReady={isReadyToClose}
          onComplete={handlePreloaderComplete}
        />
      )}
      <SmoothScroll>{children}</SmoothScroll>
    </>
  );
}
