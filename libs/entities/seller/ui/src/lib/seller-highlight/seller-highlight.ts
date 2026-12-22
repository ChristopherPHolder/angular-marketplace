import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import {
  Seller,
  isSellerNew,
  isTopSeller,
} from '@marketplace/entities/seller/model';

/** What people look for in a seller. Cards, headers and hover cards share it. */
@Component({
  selector: 'entity-seller-highlight',
  imports: [Badge, Icon, NumberPipe, Rating, TextPipe],
  templateUrl: './seller-highlight.html',
  styleUrl: './seller-highlight.scss',
})
export class SellerHighlight {
  readonly seller = input.required<Seller>();

  protected readonly isTop = computed(() => isTopSeller(this.seller()));
  protected readonly isNew = computed(() => isSellerNew(this.seller()));
}
