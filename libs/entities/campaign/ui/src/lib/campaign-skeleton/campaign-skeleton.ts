import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Holds the place of campaigns that are still loading, in the size they will have. */
@Component({
  selector: 'entity-campaign-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  templateUrl: './campaign-skeleton.html',
  styleUrl: './campaign-skeleton.scss',
})
export class CampaignSkeleton {
  /** Which view is coming. */
  readonly like = input<'card' | 'row' | 'tile'>('card');
  readonly count = input(1);

  protected readonly places = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index),
  );
}
