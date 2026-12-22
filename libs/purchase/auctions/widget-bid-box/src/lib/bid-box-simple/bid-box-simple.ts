import { Component, input, output } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Bid } from '@marketplace/entities/bid/model';
import { Money } from '@marketplace/toolkit/money';
import { BidBoxForm } from '../bid-box-form/bid-box-form';

/** What it stands at, and one field. */
@Component({
  selector: 'purchase-bid-box-simple',
  imports: [BidBoxForm, MoneyPipe, TextPipe],
  template: `<p class="now">
      <span>{{ (count() ? 'Highest bid' : 'Starts at') | text }}</span>
      <strong>{{ current() | money }}</strong>
      <small>{{ '{count} bids' | text: { count: count() } }}</small>
    </p>
    <purchase-bid-box-form
      [least]="least()"
      [busy]="busy()"
      submitLabel="Place your bid"
      (placed)="placed.emit($event)"
    />`,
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
  `,
})
export class BidBoxSimple {
  readonly current = input.required<Money>();
  readonly least = input.required<Money>();
  readonly count = input.required<number>();
  readonly bids = input.required<readonly Bid[]>();
  readonly busy = input.required<boolean>();
  readonly placed = output<number>();
}
