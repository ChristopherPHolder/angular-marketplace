import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Holds the place of events that are still loading, in the size they will have. */
@Component({
  selector: 'entity-venue-event-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  templateUrl: './venue-event-skeleton.html',
  styleUrl: './venue-event-skeleton.scss',
})
export class VenueEventSkeleton {
  /** Which view is coming. */
  readonly like = input<'card' | 'row' | 'tile'>('card');
  readonly count = input(1);

  protected readonly places = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index),
  );
}
