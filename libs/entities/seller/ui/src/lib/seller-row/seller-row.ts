import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Rating } from '@marketplace/design-system/rating';
import {
  SELLER_STATUSES,
  Seller,
  sellerOption,
  sellerTitle,
} from '@marketplace/entities/seller/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-seller-row',
  imports: [Avatar, Badge, CardLink, MarketLink, NumberPipe, Rating, TextPipe],
  templateUrl: './seller-row.html',
  styleUrl: './seller-row.scss',
})
export class SellerRow {
  readonly seller = input.required<Seller>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => sellerTitle(this.seller()));
  protected readonly status = computed(() =>
    sellerOption(SELLER_STATUSES, this.seller().status),
  );
}
