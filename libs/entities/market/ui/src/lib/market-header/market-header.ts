import { Component, computed, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import {
  MARKET_STATUSES,
  Market,
  marketOption,
  marketTitle,
} from '@marketplace/entities/market/model';

import { MarketHighlight } from '../market-highlight/market-highlight';

/** The top of a page about one market. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-market-header',
  imports: [Avatar, Badge, MarketHighlight, NumberPipe, TextPipe],
  templateUrl: './market-header.html',
  styleUrl: './market-header.scss',
})
export class MarketHeader {
  readonly market = input.required<Market>();

  protected readonly title = computed(() => marketTitle(this.market()));
  protected readonly status = computed(() =>
    marketOption(MARKET_STATUSES, this.market().status),
  );
}
