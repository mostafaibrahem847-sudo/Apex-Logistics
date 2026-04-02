export const SCREEN_READY_EVENT = 'apex:screen-ready';
export const PAGE_MEDIA_READY_EVENT = 'apex:page-media-ready';
export const ACTIVE_PRELOADER_SELECTOR = '[data-apex-preloader="active"]';
export const ACTIVE_TRANSITION_SELECTOR = '[data-apex-transition-active="true"]';

const TRACKED_VIDEO_SELECTOR = 'video[data-apex-await-loader="true"]';
const PAGE_MEDIA_TIMEOUT_MS = 15000;

function isVideoReady(video: HTMLVideoElement) {
  return video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA;
}

export function waitForPageMedia(timeoutMs = PAGE_MEDIA_TIMEOUT_MS) {
  if (typeof window === 'undefined') {
    return Promise.resolve();
  }

  const trackedVideos = Array.from(
    document.querySelectorAll<HTMLVideoElement>(TRACKED_VIDEO_SELECTOR)
  );

  if (trackedVideos.length === 0) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    let isSettled = false;
    const cleanupCallbacks: Array<() => void> = [];
    const pendingVideos = new Set(
      trackedVideos.filter((video) => !isVideoReady(video))
    );

    const finish = () => {
      if (isSettled) return;

      isSettled = true;
      cleanupCallbacks.forEach((cleanup) => cleanup());
      resolve();
    };

    if (pendingVideos.size === 0) {
      finish();
      return;
    }

    trackedVideos.forEach((video) => {
      if (!pendingVideos.has(video)) {
        return;
      }

      const handleReady = () => {
        pendingVideos.delete(video);

        if (pendingVideos.size === 0) {
          finish();
        }
      };

      video.addEventListener('loadeddata', handleReady, { once: true });
      video.addEventListener('canplay', handleReady, { once: true });
      video.addEventListener('error', handleReady, { once: true });

      cleanupCallbacks.push(() => {
        video.removeEventListener('loadeddata', handleReady);
        video.removeEventListener('canplay', handleReady);
        video.removeEventListener('error', handleReady);
      });
    });

    const timeoutId = window.setTimeout(finish, timeoutMs);
    cleanupCallbacks.push(() => window.clearTimeout(timeoutId));
  });
}
