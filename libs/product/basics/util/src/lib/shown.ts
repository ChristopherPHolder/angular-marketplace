import { Signal } from '@angular/core';
import { oneOf, text } from '@marketplace/core/configuration/util';

/** What there is to see of a listing right now. */
export type ShownState = 'nowhere' | 'loading' | 'failed' | 'empty' | 'shown';

/** What `product-frame` needs to know. `injectListing()` gives it. */
export interface Shown {
  readonly state: Signal<ShownState>;
  /** A tab or a title around it says it already. */
  readonly label?: string;
  retry(): void;
}

/** Every widget here asks for these two in the same way. */
export const heading = (standard: string) => text(standard, 'Heading');
export const whenEmpty = () =>
  oneOf(
    { hide: 'Leave it out', say: 'Say so' },
    'When there is nothing to show',
  );
export type WhenEmpty = 'hide' | 'say';
