import { Component, booleanAttribute, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Image } from '@marketplace/design-system/image';
import {
  LISTING_STATUSES,
  Listing,
  listingOption,
} from '@marketplace/entities/listing/model';

/** The first picture, with what people have to know before they open it. */
@Component({
  selector: 'entity-listing-picture',
  imports: [Badge, Image, TextPipe],
  templateUrl: './listing-picture.html',
  styleUrl: './listing-picture.scss',
})
export class ListingPicture {
  readonly listing = input.required<Listing>();

  readonly ratio = input('4 / 3');
  /** Without anything written on it. */
  readonly plain = input(false, { transform: booleanAttribute });
  protected readonly status = computed(() => {
    const { status } = this.listing();
    return status === 'live'
      ? undefined
      : listingOption(LISTING_STATUSES, status);
  });
}
