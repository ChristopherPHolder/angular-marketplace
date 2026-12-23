import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  OFFER_STATUSES,
  Offer,
  nextOfferStatuses,
} from '@marketplace/entities/offer/model';

/** Every status one offer can have, where it is now and what may come next. */
@Component({
  selector: 'entity-offer-flow',
  imports: [TextPipe],
  templateUrl: './offer-flow.html',
  styleUrl: './offer-flow.scss',
})
export class OfferFlow {
  readonly offer = input.required<Offer>();

  protected readonly looking = linkedSignal(() => this.offer().status);
  protected readonly steps = computed(() => {
    const next = nextOfferStatuses(this.offer());
    return OFFER_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.offer().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextOfferStatuses({ ...this.offer(), status: this.looking() });
    return OFFER_STATUSES.filter(({ value }) => next.includes(value));
  });
}
