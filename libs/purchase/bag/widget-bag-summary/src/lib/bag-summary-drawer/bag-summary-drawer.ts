import { Component, input, output, signal } from '@angular/core';
import { MoneyPipe, TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Button } from '@marketplace/design-system/button';
import { Drawer } from '@marketplace/design-system/drawer';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { BagItem } from '@marketplace/purchase/bag/data-access';
import { Money } from '@marketplace/toolkit/money';
import { BagSummaryLines } from '../bag-summary-lines/bag-summary-lines';
import { BagSummaryOptions } from '../bag-summary-options';

/** A button with the sum on it. The bag slides in from the side. */
@Component({
  selector: 'purchase-bag-summary-drawer',
  imports: [
    BagSummaryLines,
    Button,
    Drawer,
    Icon,
    Link,
    MarketLink,
    MoneyPipe,
    TextPipe,
  ],
  template: `<button
      type="button"
      dsButton
      variant="secondary"
      (click)="isOpen.set(true)"
    >
      <ds-icon name="bag" /> {{ options().title | text }}
      <strong>{{ total() | money }}</strong>
    </button>
    <ds-drawer
      [(open)]="isOpen"
      [heading]="options().title | text"
      [closeLabel]="'Close' | text"
    >
      <purchase-bag-summary-lines
        [items]="items()"
        (changed)="changed.emit($event)"
      />
      <div slot="actions" class="end">
        <p class="total">
          <span>{{ 'Together' | text }}</span>
          <strong>{{ total() | money }}</strong>
        </p>
        <a dsButton size="large" wide coreMarketLink="purchase/checkout">{{
          options().button | text
        }}</a>
        <a dsLink coreMarketLink="purchase/bag">{{
          'See the whole bag' | text
        }}</a>
      </div>
    </ds-drawer>`,
  styles: `
    .end {
      display: grid;
      gap: calc(var(--space) * 3);
      inline-size: 100%;
    }
    .total {
      display: flex;
      justify-content: space-between;
      margin: 0;
      font-size: 1.125rem;
    }
  `,
})
export class BagSummaryDrawer {
  readonly options = input.required<BagSummaryOptions>();
  readonly items = input.required<readonly BagItem[]>();
  readonly total = input.required<Money | undefined>();
  readonly changed = output<{
    readonly listingId: string;
    readonly quantity: number;
  }>();

  protected readonly isOpen = signal(false);
}
