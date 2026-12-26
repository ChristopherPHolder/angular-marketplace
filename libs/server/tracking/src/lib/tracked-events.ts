import { Context, Effect, Layer } from 'effect';
import { TrackedEvent } from '@marketplace/core/tracking/util';

/** Whoever makes up names can't fill the memory with them. */
const MOST_NAMES = 10_000;

/** How often each thing was seen or clicked. Never by whom. */
export class TrackedEvents extends Context.Service<
  TrackedEvents,
  {
    readonly add: (event: TrackedEvent) => Effect.Effect<void>;
    readonly count: (event: TrackedEvent) => Effect.Effect<number>;
  }
>()('marketplace/server/tracking/TrackedEvents') {
  static readonly layer = Layer.sync(TrackedEvents, () => {
    const counts = new Map<string, number>();
    return TrackedEvents.of({
      add: (event) =>
        Effect.sync(() => {
          const key = keyOf(event);
          if (counts.size >= MOST_NAMES && !counts.has(key)) return;
          counts.set(key, (counts.get(key) ?? 0) + 1);
        }),
      count: (event) => Effect.sync(() => counts.get(keyOf(event)) ?? 0),
    });
  });
}

function keyOf(event: TrackedEvent): string {
  switch (event.type) {
    case 'page-view':
      return `${event.type} ${event.path}`;
    case 'widget-view':
      return `${event.type} ${event.widget}`;
    case 'click':
      return `${event.type} ${event.target}`;
  }
}
