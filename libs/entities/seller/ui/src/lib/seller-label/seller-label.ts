import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  SELLER_STATUSES,
  Seller,
  sellerOption,
} from '@marketplace/entities/seller/model';

/** Where it stands, in a word and a color: waiting for approval, active, away, blocked, closed. */
@Component({
  selector: 'entity-seller-label',
  imports: [Badge, TextPipe],
  templateUrl: './seller-label.html',
  styleUrl: './seller-label.scss',
})
export class SellerLabel {
  readonly seller = input.required<Seller>();

  protected readonly status = computed(() =>
    sellerOption(SELLER_STATUSES, this.seller().status),
  );
}
