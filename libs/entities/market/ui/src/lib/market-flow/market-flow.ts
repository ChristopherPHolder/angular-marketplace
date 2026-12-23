import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  MARKET_STATUSES,
  Market,
  nextMarketStatuses,
} from '@marketplace/entities/market/model';

/** Every status one market can have, where it is now and what may come next. */
@Component({
  selector: 'entity-market-flow',
  imports: [TextPipe],
  templateUrl: './market-flow.html',
  styleUrl: './market-flow.scss',
})
export class MarketFlow {
  readonly market = input.required<Market>();

  protected readonly looking = linkedSignal(() => this.market().status);
  protected readonly steps = computed(() => {
    const next = nextMarketStatuses(this.market());
    return MARKET_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.market().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextMarketStatuses({
      ...this.market(),
      status: this.looking(),
    });
    return MARKET_STATUSES.filter(({ value }) => next.includes(value));
  });
}
