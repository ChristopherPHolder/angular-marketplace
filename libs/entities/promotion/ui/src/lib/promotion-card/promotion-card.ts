import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  PROMOTION_STATUSES,
  Promotion,
  promotionOption,
  promotionTitle,
} from '@marketplace/entities/promotion/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PromotionHighlight } from '../promotion-highlight/promotion-highlight';

/** Promotion for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-promotion-card',
  imports: [
    Badge,
    Card,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    PromotionHighlight,
    TextPipe,
  ],
  templateUrl: './promotion-card.html',
  styleUrl: './promotion-card.scss',
})
export class PromotionCard {
  readonly promotion = input.required<Promotion>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => promotionTitle(this.promotion()));
  protected readonly status = computed(() =>
    promotionOption(PROMOTION_STATUSES, this.promotion().status),
  );
}
