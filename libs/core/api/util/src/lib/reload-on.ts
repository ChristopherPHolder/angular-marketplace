import { ResourceRef, effect, untracked } from '@angular/core';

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
  effect(() => {
    changes();
    if (!isFirst) untracked(() => loaded.reload());
    isFirst = false;
  });
  return loaded;
}
