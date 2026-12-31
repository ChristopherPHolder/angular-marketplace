import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  APP_BOOTSTRAP_LISTENER,
  ApplicationRef,
  InjectionToken,
  PLATFORM_ID,
  PendingTasks,
  Provider,
  inject,
  ɵCACHE_ACTIVE as SENT_ALONG,
} from '@angular/core';
import {
  SERVER_REQUEST_TRACKER,
  provideStreamHydration,
} from '@push-based/ngstream-core';

/**
 * Lets the server send a page in parts, and the browser take them. After
 * `provideClientHydration()`, which it replaces a provider of.
 *
 * A page is sent once everything it loads itself is there: its title, what it
 * says to search engines and how it is arranged depend on that, and none of it
 * can follow later. What `provideArrivingLater()` is around doesn't hold it
 * back.
 *
 * The package would follow everything a page waits for. Here that is turned
 * around, for all but the parts that say so.
 */
export function provideSentInParts(): Provider[] {
  return [
    provideStreamHydration() as unknown as Provider,
    { provide: PendingTasks, useClass: PendingTasks },
    {
      provide: APP_BOOTSTRAP_LISTENER,
      multi: true,
      useFactory: useWhatWasSentUntilTheEnd,
    },
  ];
}

/**
 * Angular forgets the data the server sent along once the app has nothing left
 * to do. With a page in parts that is when the first of it is alive: a part
 * that comes to life after that would ask for its data again, and draw that it
 * loads over what was there. So here it is forgotten after the last part.
 */
function useWhatWasSentUntilTheEnd(): () => void {
  const whenAlive = injectWhenAlive();
  const sentAlong = inject(SENT_ALONG, { optional: true });
  const isOpen =
    isPlatformBrowser(inject(PLATFORM_ID)) && isArriving(inject(DOCUMENT));
  return () => {
    if (!sentAlong || !isOpen) return;
    let isInUse = true;
    Object.defineProperty(sentAlong, 'isActive', {
      get: () => isInUse,
      // Angular's own word for it, which comes too early.
      set: () => undefined,
    });
    void whenAlive().then(() => (isInUse = false));
  };
}

/**
 * Waits until the app has nothing left to do, and with a page in parts, until
 * the last of them is alive. For the browser.
 */
export function injectWhenAlive(): () => Promise<void> {
  const document = inject(DOCUMENT);
  const app = inject(ApplicationRef);
  return async () => {
    if (isArriving(document)) {
      await new Promise((resolve) =>
        document.addEventListener('DOMContentLoaded', resolve, { once: true }),
      );
      // The parts are let go in a task of their own, which was there first.
      await new Promise((resolve) => setTimeout(resolve));
    }
    await app.whenStable();
  };
}

const isArriving = ({ readyState }: Document): boolean =>
  readyState === 'loading';

/**
 * For the injector of a part of a page that may arrive after it, such as a
 * widget. What is loaded in there doesn't hold the page back: the server sends
 * the part again when it is there. Needs a `@defer` block with a `hydrate`
 * trigger around the part, which is how it gets into a page that was sent.
 *
 * Means nothing where a page is drawn whole, and in the browser.
 */
export function provideArrivingLater(): Provider {
  return {
    provide: PendingTasks,
    useFactory: () => {
      const tracker = inject(SERVER_REQUEST_TRACKER, { optional: true });
      return tracker
        ? new FollowedTasks(tracker.trackTask.bind(tracker))
        : inject(PendingTasks, { skipSelf: true });
    },
  };
}

/** Whether this is in a part that the server may send after the page. */
export const injectArrivesLater = (): boolean =>
  inject(PendingTasks) instanceof FollowedTasks;

/**
 * A part that may arrive later calls it when it is created. A server that
 * sends pages in parts leaves such a part for when the page waits for nothing
 * else, and only then the part asks for its data: one more wait after the
 * other. With this the server draws it right away, so everything a page needs
 * is asked for at once. Does nothing anywhere else.
 */
export const PART_APPEARED = new InjectionToken<() => void>('PART_APPEARED', {
  providedIn: 'root',
  factory: () => () => undefined,
});

/** Tells whoever sends the page of a task, where Angular would wait for it. */
class FollowedTasks extends PendingTasks {
  constructor(private readonly follow: () => () => void) {
    super();
  }

  // `run()` calls this.
  override add(): () => void {
    return this.follow();
  }
}
