import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Bidder } from '@marketplace/entities/bidder/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { BidderHighlight } from '../bidder-highlight/bidder-highlight';
import { BidderLabel } from '../bidder-label/bidder-label';
import { BidderTitlePipe } from '../bidder-title-pipe';

/** Bidder for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-bidder-card',
  imports: [
    BidderHighlight,
    BidderLabel,
    BidderTitlePipe,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './bidder-card.html',
  styleUrl: './bidder-card.scss',
})
export class BidderCard {
  readonly bidder = input.required<Bidder>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
