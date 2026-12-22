import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Holds the place of prices that are still loading, in the size they will have. */
@Component({
  selector: 'entity-price-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  templateUrl: './price-skeleton.html',
  styleUrl: './price-skeleton.scss',
})
export class PriceSkeleton {
  /** Which view is coming. */
  readonly like = input<'card' | 'row' | 'tile'>('card');
  readonly count = input(1);

  protected readonly places = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index),
  );
}
