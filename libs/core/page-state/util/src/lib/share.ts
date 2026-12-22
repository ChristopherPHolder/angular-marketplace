import { DestroyRef, Signal, inject } from '@angular/core';
import { PageKey, PageList } from './page-key';
import { Contribution, PageState, PageValue } from './page-state';

/**
 * What somebody chose elsewhere on the page. The widget works without it too:
 *
 * ```ts
 * private readonly quantity = readFromPage(CHOSEN_QUANTITY);
 * protected readonly total = computed(() => (this.quantity() ?? 1) * this.price());
 * ```
 *
 * `npm run libraries` finds these calls and tells the studio what goes together,
 * so name the key in the widget itself and not in a function it calls.
 */
export function readFromPage<T>(key: PageKey<T>): Signal<T | undefined>;
export function readFromPage<T>(
  list: PageList<T>,
): Signal<readonly Contribution<T>[]>;
export function readFromPage<T>(
  from: PageKey<T> | PageList<T>,
): Signal<unknown> {
  const page = inject(PageState);
  return from.kind === 'list' ? page.list(from) : page.value(from).asReadonly();
}

/**
 * The same, for a widget that is no use without it. Tests and the studio say so
 * when nothing on a page provides it. It can still be `undefined`, until
 * somebody has chosen.
 */
export function needFromPage<T>(key: PageKey<T>): Signal<T | undefined> {
  return readFromPage(key);
}

/** What people choose in this widget, or in another one that shares the same. */
export function shareWithPage<T>(key: PageKey<T>): PageValue<T> {
  return inject(PageState).value(key);
}

/**
 * Adds one entry to a list of the page, for as long as this widget is there:
 *
 * ```ts
 * contributeToPage(PRICE_PARTS, 'engraving', () =>
 *   this.words() ? { label: 'Engraving', amount: this.fee, per: 'once' } : undefined,
 * );
 * ```
 */
export function contributeToPage<T>(
  list: PageList<T>,
  key: string,
  entry: () => T | undefined,
): void {
  const takeAway = inject(PageState).contribute(list, key, entry);
  inject(DestroyRef).onDestroy(takeAway);
}
