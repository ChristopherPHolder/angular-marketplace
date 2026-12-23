import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  RATE_CARD_STATUSES,
  RateCard,
  nextRateCardStatuses,
} from '@marketplace/entities/rate-card/model';

/** Every status one rate card can have, where it is now and what may come next. */
@Component({
  selector: 'entity-rate-card-flow',
  imports: [TextPipe],
  templateUrl: './rate-card-flow.html',
  styleUrl: './rate-card-flow.scss',
})
export class RateCardFlow {
  readonly rateCard = input.required<RateCard>();

  protected readonly looking = linkedSignal(() => this.rateCard().status);
  protected readonly steps = computed(() => {
    const next = nextRateCardStatuses(this.rateCard());
    return RATE_CARD_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.rateCard().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextRateCardStatuses({
      ...this.rateCard(),
      status: this.looking(),
    });
    return RATE_CARD_STATUSES.filter(({ value }) => next.includes(value));
  });
}
