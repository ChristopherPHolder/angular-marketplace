import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { Rating } from '@marketplace/design-system/rating';
import {
  SELLER_STATUSES,
  Seller,
  sellerOption,
  sellerTitle,
} from '@marketplace/entities/seller/model';

import { SellerHighlight } from '../seller-highlight/seller-highlight';

/** The top of a page about one seller. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-seller-header',
  imports: [Avatar, Badge, NumberPipe, Rating, SellerHighlight, TextPipe],
  templateUrl: './seller-header.html',
  styleUrl: './seller-header.scss',
})
export class SellerHeader {
  readonly seller = input.required<Seller>();

  protected readonly title = computed(() => sellerTitle(this.seller()));
  protected readonly status = computed(() =>
    sellerOption(SELLER_STATUSES, this.seller().status),
  );
}
