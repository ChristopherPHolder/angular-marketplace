import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Icon } from '@marketplace/design-system/icon';
import {
  PROMOTION_KIND_OPTIONS,
  Promotion,
  promotionOption,
} from '@marketplace/entities/promotion/model';

import { PromotionHighlight } from '../promotion-highlight/promotion-highlight';
import { PromotionLabel } from '../promotion-label/promotion-label';
import { PromotionTitlePipe } from '../promotion-title-pipe';

/** The top of a page about one promotion. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-promotion-header',
  imports: [
    Badge,
    DatePipe,
    Icon,
    NumberPipe,
    PromotionHighlight,
    PromotionLabel,
    PromotionTitlePipe,
    TextPipe,
  ],
  templateUrl: './promotion-header.html',
  styleUrl: './promotion-header.scss',
})
export class PromotionHeader {
  readonly promotion = input.required<Promotion>();

  protected readonly kindOption = computed(() =>
    promotionOption(PROMOTION_KIND_OPTIONS, this.promotion().kind),
  );
}
