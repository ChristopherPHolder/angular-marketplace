import { Component, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { RateCard } from '@marketplace/entities/rate-card/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RateCardTitlePipe } from '../rate-card-title-pipe';

/** A small square for a shelf or a dashboard: what it is and one number. */
@Component({
  selector: 'entity-rate-card-tile',
  imports: [CardLink, Icon, MarketLink, MoneyPipe, RateCardTitlePipe],
  templateUrl: './rate-card-tile.html',
  styleUrl: './rate-card-tile.scss',
})
export class RateCardTile {
  readonly rateCard = input.required<RateCard>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
