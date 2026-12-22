import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import { Promotion } from '@marketplace/entities/promotion/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PromotionHighlight } from '../promotion-highlight/promotion-highlight';
import { PromotionLabel } from '../promotion-label/promotion-label';
import { PromotionTitlePipe } from '../promotion-title-pipe';

/** Promotion for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-promotion-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PromotionHighlight,
    PromotionLabel,
    PromotionTitlePipe,
    TextPipe,
  ],
  templateUrl: './promotion-card.html',
  styleUrl: './promotion-card.scss',
})
export class PromotionCard {
  readonly promotion = input.required<Promotion>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
