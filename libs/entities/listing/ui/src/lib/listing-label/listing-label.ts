import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  LISTING_STATUSES,
  Listing,
  listingOption,
} from '@marketplace/entities/listing/model';

/** Where it stands, in a word and a color: draft, in review, live, reserved, paused, sold, expired, rejected. */
@Component({
  selector: 'entity-listing-label',
  imports: [Badge, TextPipe],
  templateUrl: './listing-label.html',
  styleUrl: './listing-label.scss',
})
export class ListingLabel {
  readonly listing = input.required<Listing>();

  protected readonly status = computed(() =>
    listingOption(LISTING_STATUSES, this.listing().status),
  );
}
