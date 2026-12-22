import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import { Rating } from '@marketplace/design-system/rating';
import {
  SELLER_KIND_OPTIONS,
  SELLER_STATUSES,
  Seller,
  sellerOption,
} from '@marketplace/entities/seller/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-seller-summary',
  imports: [Badge, DatePipe, Icon, NumberPipe, Rating, TextPipe],
  templateUrl: './seller-summary.html',
  styleUrl: './seller-summary.scss',
})
export class SellerSummary {
  readonly seller = input.required<Seller>();

  protected readonly status = computed(() =>
    sellerOption(SELLER_STATUSES, this.seller().status),
  );
  protected readonly kindOption = computed(() =>
    sellerOption(SELLER_KIND_OPTIONS, this.seller().kind),
  );
}
