import {
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  QUOTE_STATUSES,
  Quote,
  quoteOption,
} from '@marketplace/entities/quote/model';
import { UniqueIds } from '@marketplace/toolkit/ids';

import { QuoteHighlight } from '../quote-highlight/quote-highlight';
import { QuoteLabel } from '../quote-label/quote-label';

/** Moving the mouse across a page shouldn't open ten of them. In milliseconds. */
const DELAY = 250;

/** Its name, and more about it next to it when somebody points at it or reaches it with the keyboard. Escape puts it away. */
@Component({
  selector: 'entity-quote-hover-card',
  imports: [Badge, QuoteHighlight, QuoteLabel, TextPipe],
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

  protected readonly status = computed(() =>
    quoteOption(QUOTE_STATUSES, this.quote().status),
  );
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
