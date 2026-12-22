import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Listing, listingPrice } from '@marketplace/entities/listing/model';

import { inject } from '@angular/core';
import { CardAttributes } from '@marketplace/core/catalog/ui';
import { MarketStore } from '@marketplace/core/configuration/util';
import { PriceLabel } from '@marketplace/entities/price/ui';

/** What people look for in a listing. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-listing-highlight',
  imports: [CardAttributes, Icon, PriceLabel],
  templateUrl: './listing-highlight.html',
  styleUrl: './listing-highlight.scss',
})
export class ListingHighlight {
  readonly listing = input.required<Listing>();

  private readonly market = inject(MarketStore);
  protected readonly price = computed(() => listingPrice(this.listing()));
  /** Unknown when the market no longer sells this type. */
  protected readonly type = computed(
    () => this.market.configuration().catalog[this.listing().type],
  );
}
