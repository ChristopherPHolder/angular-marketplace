import { InjectionToken, PendingTasks, Provider, inject } from '@angular/core';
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
  ];
}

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
