import { Component, computed, input, output } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Bid, lowestNextBid } from '@marketplace/entities/bid/model';
import { Money } from '@marketplace/toolkit/money';

/** The latest bids, and buttons to be quick, for when many bid at once. */
@Component({
  selector: 'purchase-bid-box-live',
  imports: [Button, MoneyPipe, TextPipe],
  template: `<p class="now">
      <span>{{ (count() ? 'Highest bid' : 'Starts at') | text }}</span>
      <strong>{{ current() | money }}</strong>
      <small>{{ '{count} bids' | text: { count: count() } }}</small>
    </p>
    <ol aria-live="polite" [attr.aria-label]="'Latest bids' | text">
      @for (bid of bids(); track bid.id) {
        <li>
          <span>{{ bid.bidderName }}</span> <b>{{ bid.amount | money }}</b>
        </li>
      }
    </ol>
    <div class="quick">
      @for (amount of quick(); track amount.amount) {
        <button
          type="button"
          dsButton
          [variant]="$first ? 'primary' : 'secondary'"
          [disabled]="busy()"
          (click)="placed.emit(amount.amount)"
        >
          {{ amount | money }}
        </button>
      }
    </div>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      background: var(--color-surface);
    }
    p {
      margin: 0;
    }
    .now span,
    .now small {
      color: var(--color-text-muted);
    }
    .now strong {
      display: block;
      font: 700 1.75rem / 1.2 var(--font-heading);
      font-variant-numeric: tabular-nums;
    }
    ol {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    li {
      display: flex;
      justify-content: space-between;
      gap: calc(var(--space) * 3);
      padding-block: calc(var(--space) * 2);
      border-block-end: 1px solid var(--color-border);
    }
    li:first-child {
      color: var(--color-success);
    }
    .quick {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(6.5rem, 1fr));
      gap: calc(var(--space) * 2);
    }
  `,
})
export class BidBoxLive {
  readonly current = input.required<Money>();
  readonly least = input.required<Money>();
  readonly count = input.required<number>();
  readonly bids = input.required<readonly Bid[]>();
  readonly busy = input.required<boolean>();
  readonly placed = output<number>();

  /** The lowest one that counts, and two steps more. */
  protected readonly quick = computed(() => {
    const first = this.least();
    const second = lowestNextBid(first);
    return [first, second, lowestNextBid(second)];
  });
}
