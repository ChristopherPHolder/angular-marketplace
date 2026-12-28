import { DOCUMENT, Provider, inject } from '@angular/core';
import { BEFORE_APP_SERIALIZED } from '@angular/platform-server';
import { SERVER_REQUEST_TRACKER } from '@push-based/ngstream-core';

/** About as many as a screen shows at first. */
const FIRST = 4;

/**
 * Lets the first pictures of a page load before its scripts. Pictures wait until
 * they are near, and which ones are near only shows after a page is laid out. By
 * then the browser fetches hundreds of scripts, and on a slow network a picture
 * waited nine seconds behind them. Here the whole page is drawn, so it is known
 * what comes first.
 *
 * Not for a page that is sent in parts: `withFirstPictures()` does it there.
 */
export function provideFirstPictures(): Provider {
  return {
    provide: BEFORE_APP_SERIALIZED,
    multi: true,
    useFactory: () => {
      const document = inject(DOCUMENT);
      const inParts = inject(SERVER_REQUEST_TRACKER, { optional: true });
      return () => {
        if (inParts) return;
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
const PICTURE = /<img\b[^>]*>/g;
const WAITS = /\sloading="[^"]*"/;

/**
 * The same for a page that is sent in parts, in the text of its first part:
 * that is what a browser reads before the scripts. The page itself can't be
 * asked there. A part the server kept from an earlier page is not in it, and
 * what is first on one page is far down on the next, so nothing that is kept
 * may say so.
 *
 * @param html the first part, with everything up to the scripts
 */
export function withFirstPictures(html: string): string {
  const start = html.indexOf('<main');
  if (start < 0) return html;
  const end = html.indexOf('</main>', start);
  const main = html.slice(start, end < 0 ? undefined : end);
  const first = [...main.matchAll(PICTURE)].slice(0, FIRST);
  const isDecided = first.some(([tag]) => tag.includes(` ${PRIORITY}=`));
  // From the last one, so the places of the others stay right.
  let marked = main;
  for (const { 0: tag, index } of first.reverse()) {
    const eager = `${tag.replace(WAITS, '').slice(0, -1)} loading="eager"${
      isDecided ? '' : ` ${PRIORITY}="high"`
    }>`;
    marked = marked.slice(0, index) + eager + marked.slice(index + tag.length);
  }
  return html.slice(0, start) + marked + html.slice(start + main.length);
}
