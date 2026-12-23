import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  SELLER_STATUSES,
  Seller,
  nextSellerStatuses,
} from '@marketplace/entities/seller/model';

/** Every status one seller can have, where it is now and what may come next. */
@Component({
  selector: 'entity-seller-flow',
  imports: [TextPipe],
  templateUrl: './seller-flow.html',
  styleUrl: './seller-flow.scss',
})
export class SellerFlow {
  readonly seller = input.required<Seller>();

  protected readonly looking = linkedSignal(() => this.seller().status);
  protected readonly steps = computed(() => {
    const next = nextSellerStatuses(this.seller());
    return SELLER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.seller().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextSellerStatuses({
      ...this.seller(),
      status: this.looking(),
    });
    return SELLER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
