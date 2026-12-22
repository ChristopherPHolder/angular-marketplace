import { Component, computed, input } from '@angular/core';

import { Avatar } from '@marketplace/design-system/avatar';
import { Seller, sellerTitle } from '@marketplace/entities/seller/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small picture. */
@Component({
  selector: 'entity-seller-label',
  imports: [Avatar, MarketLink],
  templateUrl: './seller-label.html',
  styleUrl: './seller-label.scss',
})
export class SellerLabel {
  readonly seller = input.required<Seller>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => sellerTitle(this.seller()));
}
