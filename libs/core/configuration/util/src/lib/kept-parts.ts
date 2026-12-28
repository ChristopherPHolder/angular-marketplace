import { InjectionToken, Service, computed, inject } from '@angular/core';
import { MarketStore } from './market-store';

/**
 * For whom the server keeps the parts of a page it drew: what it knows about
 * the visit that no configuration says, or `false` where nothing is kept.
 * That is in the browser, on a server that keeps nothing, and for a page that
 * is one visitor's.
 */
export const KEPT_FOR = new InjectionToken<string | false>('KEPT_FOR', {
  providedIn: 'root',
  factory: () => false,
});

/**
 * Names a part of a page by everything it shows, so the server writes it into
 * the next page as it drew it for this one:
 *
 * ```html
 * <entity-listing-card
 *   *ssrCache="kept.as(listing, path)"
 *   [listing]="listing"
 *   [link]="path"
 * />
 * ```
 *
 * The market's configuration is in every name, with its language and its
 * texts. Everything else the part gets has to be passed. A part that shows the
 * time, or anything of the visitor, is never the same twice: `false` for it.
 */
@Service()
export class KeptParts {
  private readonly whom = inject(KEPT_FOR);
  private readonly market = inject(MarketStore);
  private readonly stamp = computed(() =>
    stampOf(JSON.stringify(this.market.configuration())),
  );
  /** Asked at every check of a template, and what was loaded doesn't change. */
  private readonly stamps = new WeakMap<object, string>();

  /** The name to keep a part under, or `false` where nothing is kept. */
  as(...shown: readonly unknown[]): string | false {
    if (this.whom === false) return false;
    const own = shown.map((one) => this.stampFor(one)).join(':');
    return `${this.whom}:${this.stamp()}:${own}`;
  }

  private stampFor(shown: unknown): string {
    if (typeof shown !== 'object' || shown === null) return String(shown);
    let stamp = this.stamps.get(shown);
    if (!stamp)
      this.stamps.set(shown, (stamp = stampOf(JSON.stringify(shown))));
    return stamp;
  }
}

/** 53 bits of a text: two versions of one thing never get the same. */
function stampOf(text: string): string {
  let high = 0xdeadbeef;
  let low = 0x41c6ce57;
  for (let index = 0; index < text.length; index++) {
    const code = text.charCodeAt(index);
    high = Math.imul(high ^ code, 2654435761);
    low = Math.imul(low ^ code, 1597334677);
  }
  high = Math.imul(high ^ (high >>> 16), 2246822507);
  high ^= Math.imul(low ^ (low >>> 13), 3266489909);
  low = Math.imul(low ^ (low >>> 16), 2246822507);
  low ^= Math.imul(high ^ (high >>> 13), 3266489909);
  return (4294967296 * (2097151 & low) + (high >>> 0)).toString(36);
}
