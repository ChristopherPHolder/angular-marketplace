import { Component, DestroyRef, inject, input, signal } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Quote } from '@marketplace/entities/quote/model';
import { UniqueIds } from '@marketplace/toolkit/ids';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { QuoteHighlight } from '../quote-highlight/quote-highlight';
import { QuoteLabel } from '../quote-label/quote-label';
import { QuoteTitlePipe } from '../quote-title-pipe';

/** Moving the mouse across a page shouldn't open ten of them. In milliseconds. */
const DELAY = 250;

/** Its name, and more about it next to it when somebody points at it or reaches it with the keyboard. Escape puts it away. */
@Component({
  selector: 'entity-quote-hover-card',
  imports: [Icon, MarketLink, QuoteHighlight, QuoteLabel, QuoteTitlePipe],
  templateUrl: './quote-hover-card.html',
  styleUrl: './quote-hover-card.scss',
  host: {
    '(pointerenter)': 'point($event)',
    '(pointerleave)': 'close()',
    '(focusin)': 'isOpen.set(true)',
    '(focusout)': 'close()',
    '(keydown.escape)': 'close()',
  },
})
export class QuoteHoverCard {
  readonly quote = input.required<Quote>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly panelId = inject(UniqueIds).next(
    'entity-quote-hover-card',
  );
  protected readonly isOpen = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
  }

  /** A finger can't point: a tap moves the focus here instead. */
  protected point({ pointerType }: PointerEvent): void {
    if (pointerType === 'touch') return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.isOpen.set(true), DELAY);
  }

  protected close(): void {
    clearTimeout(this.timer);
    this.isOpen.set(false);
  }
}
