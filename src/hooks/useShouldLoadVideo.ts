import { useSyncExternalStore } from 'react';

export const shouldRenderVideo = () => {
  if (typeof window !== 'undefined') {
    const userAgent = window.navigator.userAgent ?? '';

    const isMobile = /android.+mobile|ip(hone|[oa]d)/i.test(userAgent);

    // Only load video on desktop devices
    // This saves network traffic
    return !isMobile;
  }
  return false;
};

const subscribe = () => () => {};

export const useShouldLoadVideo = () =>
  useSyncExternalStore(subscribe, shouldRenderVideo, () => false);
