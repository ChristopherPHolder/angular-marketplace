import { ResourceRef, effect, signal, untracked } from '@angular/core';

/**
 * Loads again whenever `changes` reads something new, and keeps what is on
 * screen until the answer is there. As part of `params`, the same would empty
 * the list first. Call it where `inject()` works.
 *
 * @param changes reads the signals that say something is out of date
 */
export function reloadOn<R extends ResourceRef<unknown>>(
  loaded: R,
  changes: () => void,
): R {
  let isFirst = true;
  /** What is on its way was asked for too early, and can’t be asked for again yet. */
  const isLate = signal(false);
  effect(() => {
    changes();
    if (!isFirst) {
      untracked(() => isLate.set(!loaded.reload() && loaded.isLoading()));
    }
    isFirst = false;
  });
  effect(() => {
    if (!isLate() || loaded.isLoading()) return;
    isLate.set(false);
    untracked(() => loaded.reload());
  });
  return loaded;
}
