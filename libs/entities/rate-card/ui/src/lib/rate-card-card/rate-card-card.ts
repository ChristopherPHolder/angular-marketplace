import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { RateCard } from '@marketplace/entities/rate-card/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { RateCardHighlight } from '../rate-card-highlight/rate-card-highlight';
import { RateCardLabel } from '../rate-card-label/rate-card-label';
import { RateCardTitlePipe } from '../rate-card-title-pipe';

/** Rate card for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-rate-card-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    RateCardHighlight,
    RateCardLabel,
    RateCardTitlePipe,
    TextPipe,
  ],
  templateUrl: './rate-card-card.html',
  styleUrl: './rate-card-card.scss',
})
export class RateCardCard {
  readonly rateCard = input.required<RateCard>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
