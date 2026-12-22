import { Component, computed, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Button } from '@marketplace/design-system/button';
import { Icon } from '@marketplace/design-system/icon';
import { Listing, listingPrice } from '@marketplace/entities/listing/model';
import { ListingTitlePipe } from '@marketplace/entities/listing/ui';
import { PriceLabel } from '@marketplace/entities/price/ui';
import { BuyBoxOptions } from '../buy-box-options';
import { BuyBoxWay } from '../buy-box-way';

/**
 * One line with the name, the price and the button, for a bar that stays in
 * sight.
 */
@Component({
  selector: 'purchase-buy-box-sticky-bar',
  imports: [Button, Icon, ListingTitlePipe, PriceLabel, TextPipe],
  template: `<div class="words">
      <strong>{{ listing() | listingTitle }}</strong>
      <entity-price-label [price]="price()" />
    </div>
    @if (isAvailable()) {
      <button type="button" dsButton (click)="pressed.emit()">
        <ds-icon [name]="way() === 'buy' ? 'bag' : 'message'" />
        {{
          (way() === 'buy' ? options().button : 'Write to the seller') | text
        }}
      </button>
    } @else {
      <span role="status">{{
        'Somebody was quicker, this one is gone' | text
      }}</span>
    }`,
  styles: `
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: calc(var(--space) * 2) calc(var(--space) * 5);
    }
    .words {
      flex: 1 1 10rem;
      min-inline-size: 0;
    }
    strong {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,
})
export class BuyBoxStickyBar {
  readonly options = input.required<BuyBoxOptions>();
  readonly listing = input.required<Listing>();
  readonly way = input.required<BuyBoxWay | undefined>();
  readonly isAvailable = input.required<boolean>();
  readonly pressed = output<void>();

  protected readonly price = computed(() => listingPrice(this.listing()));
}
