import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  PRICE_LIST_STATUSES,
  PriceList,
  nextPriceListStatuses,
} from '@marketplace/entities/price-list/model';

/** Every status one price list can have, where it is now and what may come next. */
@Component({
  selector: 'entity-price-list-flow',
  imports: [TextPipe],
  templateUrl: './price-list-flow.html',
  styleUrl: './price-list-flow.scss',
})
export class PriceListFlow {
  readonly priceList = input.required<PriceList>();

  protected readonly looking = linkedSignal(() => this.priceList().status);
  protected readonly steps = computed(() => {
    const next = nextPriceListStatuses(this.priceList());
    return PRICE_LIST_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.priceList().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextPriceListStatuses({
      ...this.priceList(),
      status: this.looking(),
    });
    return PRICE_LIST_STATUSES.filter(({ value }) => next.includes(value));
  });
}
