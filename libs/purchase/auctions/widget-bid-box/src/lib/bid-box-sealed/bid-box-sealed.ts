import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Bid } from '@marketplace/entities/bid/model';
import { Money } from '@marketplace/toolkit/money';
import { BidBoxForm } from '../bid-box-form/bid-box-form';

/** Nobody sees what others bid, for tenders and rare things. */
@Component({
  selector: 'purchase-bid-box-sealed',
  imports: [BidBoxForm, Icon, TextPipe],
  template: `<p>
      <ds-icon name="lock" />
      {{
        'All bids stay secret until the end. Say what it is worth to you, you can only bid once.'
          | text
      }}
    </p>
    <purchase-bid-box-form
      [least]="start()"
      [busy]="busy()"
      submitLabel="Hand in your bid"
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
  `,
})
export class BidBoxSealed {
  readonly least = input.required<Money>();
  readonly start = input.required<Money>();
  readonly bids = input.required<readonly Bid[]>();
  readonly busy = input.required<boolean>();
  readonly placed = output<number>();
}
