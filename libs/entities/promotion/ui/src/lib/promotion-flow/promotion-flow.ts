import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  PROMOTION_STATUSES,
  Promotion,
  nextPromotionStatuses,
} from '@marketplace/entities/promotion/model';

/** Every status one promotion can have, where it is now and what may come next. */
@Component({
  selector: 'entity-promotion-flow',
  imports: [TextPipe],
  templateUrl: './promotion-flow.html',
  styleUrl: './promotion-flow.scss',
})
export class PromotionFlow {
  readonly promotion = input.required<Promotion>();

  protected readonly looking = linkedSignal(() => this.promotion().status);
  protected readonly steps = computed(() => {
    const next = nextPromotionStatuses(this.promotion());
    return PROMOTION_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.promotion().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextPromotionStatuses({
      ...this.promotion(),
      status: this.looking(),
    });
    return PROMOTION_STATUSES.filter(({ value }) => next.includes(value));
  });
}
