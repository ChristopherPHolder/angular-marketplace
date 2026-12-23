import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Listing } from '@marketplace/entities/listing/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { ListingTitlePipe } from '../listing-title-pipe';

/** The listings by their pictures, large enough to recognise. */
@Component({
  selector: 'entity-listing-wall',
  imports: [ListingTitlePipe, MarketLink, NumberPipe, TextPipe],
  templateUrl: './listing-wall.html',
  styleUrl: './listing-wall.scss',
})
export class ListingWall {
  readonly listings = input.required<readonly Listing[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.listings().filter((one) => one.pictures?.[0]),
  );
  protected readonly without = computed(
    () => this.listings().length - this.pictured().length,
  );
}
