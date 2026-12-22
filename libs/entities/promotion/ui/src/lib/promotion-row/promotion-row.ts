import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Icon } from '@marketplace/design-system/icon';
import {
  PROMOTION_KIND_OPTIONS,
  Promotion,
  promotionOption,
} from '@marketplace/entities/promotion/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { PromotionLabel } from '../promotion-label/promotion-label';
import { PromotionTitlePipe } from '../promotion-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-promotion-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Icon,
    MarketLink,
    NumberPipe,
    PromotionLabel,
    PromotionTitlePipe,
    TextPipe,
  ],
  templateUrl: './promotion-row.html',
  styleUrl: './promotion-row.scss',
})
export class PromotionRow {
  readonly promotion = input.required<Promotion>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly kindOption = computed(() =>
    promotionOption(PROMOTION_KIND_OPTIONS, this.promotion().kind),
  );
}
