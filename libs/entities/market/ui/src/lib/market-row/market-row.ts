import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { CardLink } from '@marketplace/design-system/card';
import { Market } from '@marketplace/entities/market/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketLabel } from '../market-label/market-label';
import { MarketTitlePipe } from '../market-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-market-row',
  imports: [
    Avatar,
    CardLink,
    MarketLabel,
    MarketLink,
    MarketTitlePipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './market-row.html',
  styleUrl: './market-row.scss',
})
export class MarketRow {
  readonly market = input.required<Market>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
