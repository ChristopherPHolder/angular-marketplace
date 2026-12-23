import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  RENTAL_STATUSES,
  Rental,
  nextRentalStatuses,
} from '@marketplace/entities/rental/model';

/** Every status one rental can have, where it is now and what may come next. */
@Component({
  selector: 'entity-rental-flow',
  imports: [TextPipe],
  templateUrl: './rental-flow.html',
  styleUrl: './rental-flow.scss',
})
export class RentalFlow {
  readonly rental = input.required<Rental>();

  protected readonly looking = linkedSignal(() => this.rental().status);
  protected readonly steps = computed(() => {
    const next = nextRentalStatuses(this.rental());
    return RENTAL_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.rental().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextRentalStatuses({
      ...this.rental(),
      status: this.looking(),
    });
    return RENTAL_STATUSES.filter(({ value }) => next.includes(value));
  });
}
