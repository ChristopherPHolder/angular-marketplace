import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  LISTING_STATUSES,
  Listing,
  nextListingStatuses,
} from '@marketplace/entities/listing/model';

/** Every status one listing can have, where it is now and what may come next. */
@Component({
  selector: 'entity-listing-flow',
  imports: [TextPipe],
  templateUrl: './listing-flow.html',
  styleUrl: './listing-flow.scss',
})
export class ListingFlow {
  readonly listing = input.required<Listing>();

  protected readonly looking = linkedSignal(() => this.listing().status);
  protected readonly steps = computed(() => {
    const next = nextListingStatuses(this.listing());
    return LISTING_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.listing().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextListingStatuses({
      ...this.listing(),
      status: this.looking(),
    });
    return LISTING_STATUSES.filter(({ value }) => next.includes(value));
  });
}
