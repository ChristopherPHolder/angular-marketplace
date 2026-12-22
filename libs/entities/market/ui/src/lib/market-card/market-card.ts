import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import {
  MARKET_STATUSES,
  Market,
  marketOption,
  marketTitle,
} from '@marketplace/entities/market/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketHighlight } from '../market-highlight/market-highlight';

/** Market for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-market-card',
  imports: [
    Avatar,
    Badge,
    Card,
    CardLink,
    DatePipe,
    MarketHighlight,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './market-card.html',
  styleUrl: './market-card.scss',
})
export class MarketCard {
  readonly market = input.required<Market>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => marketTitle(this.market()));
  protected readonly status = computed(() =>
    marketOption(MARKET_STATUSES, this.market().status),
  );
}
