import { Component, computed, input } from '@angular/core';
import { Listing, listingPrice } from '@marketplace/entities/listing/model';
import { PriceLabel } from '@marketplace/entities/price/ui';

/** What it costs, for the heading of its page. */
@Component({
  selector: 'entity-listing-price-tag',
  imports: [PriceLabel],
  template: '<entity-price-label [price]="price()" />',
  styles: `
    :host {
      display: block;
      font: 600 1.5rem / 1.3 var(--font-heading);
    }
  `,
})
export class ListingPriceTag {
  readonly listing = input.required<Listing>();

  protected readonly price = computed(() => listingPrice(this.listing()));
}
