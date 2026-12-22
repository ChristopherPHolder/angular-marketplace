import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import {
  MARKET_STATUSES,
  Market,
  marketOption,
  marketTitle,
} from '@marketplace/entities/market/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-market-row',
  imports: [Avatar, Badge, CardLink, MarketLink, NumberPipe, TextPipe],
  templateUrl: './market-row.html',
  styleUrl: './market-row.scss',
})
export class MarketRow {
  readonly market = input.required<Market>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => marketTitle(this.market()));
  protected readonly status = computed(() =>
    marketOption(MARKET_STATUSES, this.market().status),
  );
}
