import { Signal } from '@angular/core';

/** What there is to see of a listing right now. */
export type ShownState = 'nowhere' | 'loading' | 'failed' | 'empty' | 'shown';

/** What `product-frame` needs to know. `injectListing()` gives it. */
export interface Shown {
  readonly state: Signal<ShownState>;
  /** A tab or a title around it says it already. */
  readonly label?: string;
  retry(): void;
}
