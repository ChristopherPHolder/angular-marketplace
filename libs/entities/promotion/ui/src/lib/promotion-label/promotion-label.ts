import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  PROMOTION_STATUSES,
  Promotion,
  promotionOption,
} from '@marketplace/entities/promotion/model';

/** Where it stands, in a word and a color: draft, planned, active, paused, ended. */
@Component({
  selector: 'entity-promotion-label',
  imports: [Badge, TextPipe],
  templateUrl: './promotion-label.html',
  styleUrl: './promotion-label.scss',
})
export class PromotionLabel {
  readonly promotion = input.required<Promotion>();

  protected readonly status = computed(() =>
    promotionOption(PROMOTION_STATUSES, this.promotion().status),
  );
}
