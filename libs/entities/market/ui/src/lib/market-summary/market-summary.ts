import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  MARKET_STATUSES,
  Market,
  marketOption,
} from '@marketplace/entities/market/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-market-summary',
  imports: [Badge, DatePipe, NumberPipe, TextPipe],
  templateUrl: './market-summary.html',
  styleUrl: './market-summary.scss',
})
export class MarketSummary {
  readonly market = input.required<Market>();

  protected readonly status = computed(() =>
    marketOption(MARKET_STATUSES, this.market().status),
  );
}
