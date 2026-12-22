import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import {
  SELLER_STATUSES,
  Seller,
  sellerOption,
  sellerTitle,
} from '@marketplace/entities/seller/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { SellerHighlight } from '../seller-highlight/seller-highlight';

/** Seller for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-seller-card',
  imports: [
    Avatar,
    Badge,
    Card,
    CardLink,
    DatePipe,
    MarketLink,
    SellerHighlight,
    TextPipe,
  ],
  templateUrl: './seller-card.html',
  styleUrl: './seller-card.scss',
})
export class SellerCard {
  readonly seller = input.required<Seller>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => sellerTitle(this.seller()));
  protected readonly status = computed(() =>
    sellerOption(SELLER_STATUSES, this.seller().status),
  );
}
