import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  BID_STATUSES,
  Bid,
  bidOption,
  bidTitle,
} from '@marketplace/entities/bid/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { BidHighlight } from '../bid-highlight/bid-highlight';

/** Bid for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-bid-card',
  imports: [
    Badge,
    BidHighlight,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './bid-card.html',
  styleUrl: './bid-card.scss',
})
export class BidCard {
  readonly bid = input.required<Bid>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => bidTitle(this.bid()));
  protected readonly status = computed(() =>
    bidOption(BID_STATUSES, this.bid().status),
  );
}
