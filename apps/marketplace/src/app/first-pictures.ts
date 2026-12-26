import { DOCUMENT, Provider, inject } from '@angular/core';
import { BEFORE_APP_SERIALIZED } from '@angular/platform-server';

/** About as many as a screen shows at first. */
const FIRST = 4;

/**
 * Lets the first pictures of a page load before its scripts. Pictures wait until
 * they are near, and which ones are near only shows after a page is laid out. By
 * then the browser fetches hundreds of scripts, and on a slow network a picture
 * waited nine seconds behind them. Here the whole page is drawn, so it is known
 * what comes first.
 */
export function provideFirstPictures(): Provider {
  return {
    provide: BEFORE_APP_SERIALIZED,
    multi: true,
    useFactory: () => {
      const document = inject(DOCUMENT);
      return () => {
        const first = [
          ...document.querySelectorAll<HTMLImageElement>('main img'),
        ].slice(0, FIRST);
        // A page that says itself what matters most keeps that in front.
        const isDecided = first.some((one) => one.hasAttribute(PRIORITY));
        for (const one of first) {
          one.setAttribute('loading', 'eager');
          if (!isDecided) one.setAttribute(PRIORITY, 'high');
        }
      };
    },
  };
}

const PRIORITY = 'fetchpriority';
