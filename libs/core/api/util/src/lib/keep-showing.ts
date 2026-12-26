import {
  ResourceRef,
  ResourceSnapshot,
  linkedSignal,
  resourceFromSnapshots,
} from '@angular/core';

/**
 * Leaves a list on screen while the next one loads, after another order, filter
 * or page. Without it the list is gone for a moment, and nothing in it can move
 * to its new place:
 *
 * ```ts
 * readonly list = keepShowing(this.store.list(this.address.request));
 * ```
 *
 * Not for a list about something else, such as another seller: what stays would
 * be wrong there.
 */
export function keepShowing<T>(
  list: ResourceRef<T | undefined>,
): ResourceRef<T | undefined> {
  type Snapshot = ResourceSnapshot<T | undefined>;
  const shown = linkedSignal<Snapshot, Snapshot>({
    source: list.snapshot,
    computation: (now, previous) => {
      const before = previous?.value;
      return now.status === 'loading' && before && before.status !== 'error'
        ? { status: 'loading', value: before.value }
        : now;
    },
  });
  const kept = resourceFromSnapshots(shown);
  const change = {
    set: (value: T | undefined) => list.set(value),
    update: (next: (value: T | undefined) => T | undefined) =>
      list.update(next),
    reload: () => list.reload(),
    destroy: () => list.destroy(),
  };
  Object.assign(kept.value, { set: change.set, update: change.update });
  // `hasValue()` only narrows on the type that has all of these.
  return Object.assign(kept, change) as unknown as ResourceRef<T | undefined>;
}
