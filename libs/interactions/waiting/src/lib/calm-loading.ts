import { Signal, effect, signal } from '@angular/core';

export interface CalmLoadingOptions {
  /** Shorter waits show nothing. In milliseconds. */
  readonly after?: number;
  /** Once it shows, it stays this long. In milliseconds. */
  readonly atLeast?: number;
}

/**
 * Says when to show that something loads. Most answers come so fast that a
 * skeleton would only flash, which feels slower than showing nothing.
 *
 * Use `loading` itself for `aria-busy`, and this for what people see. Call it
 * where `inject()` works.
 */
export function calmLoading(
  loading: Signal<boolean>,
  { after = 200, atLeast = 400 }: CalmLoadingOptions = {},
): Signal<boolean> {
  const visible = signal(false);
  let shownAt = 0;

  effect((onCleanup) => {
    const isLoading = loading();
    if (isLoading === visible()) return;
    const wait = isLoading
      ? after
      : Math.max(0, shownAt + atLeast - Date.now());
    const timer = setTimeout(() => {
      if (isLoading) shownAt = Date.now();
      visible.set(isLoading);
    }, wait);
    onCleanup(() => clearTimeout(timer));
  });

  return visible.asReadonly();
}
