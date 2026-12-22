import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Market } from '@marketplace/entities/market/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketHighlight } from '../market-highlight/market-highlight';
import { MarketLabel } from '../market-label/market-label';
import { MarketTitlePipe } from '../market-title-pipe';

/** Market for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-market-card',
  imports: [
    Avatar,
    Card,
    CardLink,
    DatePipe,
    MarketHighlight,
    MarketLabel,
    MarketLink,
    MarketTitlePipe,
    TextPipe,
  ],
  templateUrl: './market-card.html',
  styleUrl: './market-card.scss',
})
export class MarketCard {
  readonly market = input.required<Market>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
