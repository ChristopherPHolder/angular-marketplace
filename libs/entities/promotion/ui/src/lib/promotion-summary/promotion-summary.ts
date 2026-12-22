import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PROMOTION_KIND_OPTIONS,
  PROMOTION_STATUSES,
  Promotion,
  promotionOption,
} from '@marketplace/entities/promotion/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-promotion-summary',
  imports: [Badge, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './promotion-summary.html',
  styleUrl: './promotion-summary.scss',
})
export class PromotionSummary {
  readonly promotion = input.required<Promotion>();

  protected readonly status = computed(() =>
    promotionOption(PROMOTION_STATUSES, this.promotion().status),
  );
  protected readonly kindOption = computed(() =>
    promotionOption(PROMOTION_KIND_OPTIONS, this.promotion().kind),
  );
}
