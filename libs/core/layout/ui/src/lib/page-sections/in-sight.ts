import {
  DOCUMENT,
  Signal,
  afterRenderEffect,
  inject,
  signal,
} from '@angular/core';

/** The part of the screen in which people read, below what sticks to the top. */
const READING = '-15% 0px -55% 0px';

/**
 * Which of several elements people are looking at: the last one that has come
 * up to where they read. Nothing before the first scroll, and on the server.
 */
export function injectInSight(
  elements: () => readonly HTMLElement[],
): Signal<HTMLElement | undefined> {
  const window = inject(DOCUMENT).defaultView;
  const inSight = signal<HTMLElement | undefined>(undefined);

  afterRenderEffect((onCleanup) => {
    const all = elements();
    if (!window?.IntersectionObserver || !all.length) return;
    const read = new Set<Element>();
    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) read.add(target);
          else read.delete(target);
        }
        // Between two of them, the one before stays.
        const last = all.findLast((element) => read.has(element));
        if (last) inSight.set(last);
      },
      { rootMargin: READING },
    );
    all.forEach((element) => observer.observe(element));
    onCleanup(() => observer.disconnect());
  });

  return inSight.asReadonly();
}
