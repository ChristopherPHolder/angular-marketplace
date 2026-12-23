import { Component, computed, input, signal } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';

import { Venue } from '@marketplace/entities/venue/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { VenueTitlePipe } from '../venue-title-pipe';

/** The halls by their picture, large enough to recognise. */
@Component({
  selector: 'entity-venue-wall',
  imports: [MarketLink, NumberPipe, TextPipe, VenueTitlePipe],
  templateUrl: './venue-wall.html',
  styleUrl: './venue-wall.scss',
})
export class VenueWall {
  readonly venues = input.required<readonly Venue[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly isLarge = signal(false);
  protected readonly pictured = computed(() =>
    this.venues().filter((one) => one.picture),
  );
  protected readonly without = computed(
    () => this.venues().length - this.pictured().length,
  );
}
