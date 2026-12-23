import { Component, computed, input } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Offer } from '@marketplace/entities/offer/model';
import {
  PriceMark,
  priceLine,
} from '@marketplace/selling/offers-received/util';

const NAMES: Readonly<Record<PriceMark['kind'], string>> = {
  asked: 'Your price',
  offered: 'This offer',
  others: 'Somebody else',
  counter: 'What you would ask',
};

/** Where an offer stands between the seller's price and what others offer. */
@Component({
  selector: 'selling-price-line',
  imports: [MoneyPipe, TextPipe],
  template: `<div class="line" aria-hidden="true">
      @for (mark of marks(); track $index) {
        <span [class]="mark.kind" [style.inset-inline-start.%]="mark.at"></span>
      }
    </div>
    <ul>
      @for (mark of marks(); track $index) {
        <li [class]="mark.kind">
          {{ names[mark.kind] | text }}
          <strong>{{
            { amount: mark.amount, currency: offer().amount.currency } | money
          }}</strong>
        </li>
      }
    </ul>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
      --mark: var(--color-text-muted);
    }
    .asked {
      --mark: var(--color-text);
    }
    .offered {
      --mark: var(--color-primary);
    }
    .counter {
      --mark: var(--color-success);
    }
    .line {
      position: relative;
      block-size: calc(var(--space) * 5);
      background: linear-gradient(
        transparent 45%,
        var(--color-border) 45% 55%,
        transparent 55%
      );
    }
    .line span {
      position: absolute;
      inset-block: 0;
      inline-size: 4px;
      margin-inline-start: -2px;
      border-radius: 2px;
      background: var(--mark);
      transition: inset-inline-start 0.2s;
    }
    .line .others {
      inset-block: 25%;
    }
    ul {
      display: flex;
      flex-wrap: wrap;
      gap: calc(var(--space) * 2) calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      padding-inline-start: calc(var(--space) * 2);
      border-inline-start: 4px solid var(--mark);
    }
    strong {
      display: block;
      font-variant-numeric: tabular-nums;
    }
    @media (prefers-reduced-motion: reduce) {
      .line span {
        transition: none;
      }
    }
  `,
})
export class PriceLine {
  readonly offer = input.required<Offer>();
  /** What other people offer for the same thing right now. */
  readonly others = input<readonly Offer[]>([]);
  readonly counter = input<number>();

  protected readonly names = NAMES;
  protected readonly marks = computed(() =>
    priceLine(this.offer(), {
      others: this.others(),
      counter: this.counter(),
    }),
  );
}
