/** jsdom has no layout, so tests say what is on screen and what the device is like. */

/**
 * Puts an `IntersectionObserver` in place that reports what the test tells it.
 * Call `restore` when the test is finished.
 */
export function fakeIntersectionObserver() {
  const observers = new Set<FakeObserver>();

  class FakeObserver {
    readonly targets = new Set<Element>();
    constructor(readonly report: IntersectionObserverCallback) {
      observers.add(this);
    }
    observe(element: Element) {
      this.targets.add(element);
    }
    unobserve(element: Element) {
      this.targets.delete(element);
    }
    disconnect() {
      observers.delete(this);
    }
  }

  const move = (element: Element, isIntersecting: boolean, top = 0) => {
    for (const observer of observers) {
      if (!observer.targets.has(element)) continue;
      observer.report(
        [
          {
            target: element,
            isIntersecting,
            intersectionRatio: isIntersecting ? 1 : 0,
            boundingClientRect: { top },
          } as unknown as IntersectionObserverEntry,
        ],
        observer as unknown as IntersectionObserver,
      );
    }
  };

  return {
    scrollTo: (element: Element) => move(element, true),
    /** It is below the screen now. */
    scrollAway: (element: Element) => move(element, false, innerHeight),
    /** It is above the screen now. */
    scrollPast: (element: Element) => move(element, false, -1),
    isWatching: (element: Element) =>
      [...observers].some(({ targets }) => targets.has(element)),
    restore: replaceGlobal('IntersectionObserver', FakeObserver),
  };
}

/**
 * Answers `matchMedia` with yes for the given queries, such as
 * `(prefers-reduced-motion: reduce)`, and no for all others. Returns `restore`.
 */
export function fakeMediaQueries(...matching: string[]): () => void {
  return replaceGlobal('matchMedia', (query: string) =>
    Object.assign(new EventTarget(), {
      media: query,
      matches: matching.includes(query),
    }),
  );
}

function replaceGlobal(name: string, value: unknown): () => void {
  const original = Object.getOwnPropertyDescriptor(globalThis, name);
  Object.defineProperty(globalThis, name, {
    value,
    configurable: true,
    writable: true,
  });
  return () => {
    if (original) Object.defineProperty(globalThis, name, original);
    else Reflect.deleteProperty(globalThis, name);
  };
}
