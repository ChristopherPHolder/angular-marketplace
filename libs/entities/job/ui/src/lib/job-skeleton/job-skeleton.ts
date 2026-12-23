import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Holds the place of jobs that are still loading, in the size they will have. */
@Component({
  selector: 'entity-job-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  templateUrl: './job-skeleton.html',
  styleUrl: './job-skeleton.scss',
})
export class JobSkeleton {
  /** Which view is coming. */
  readonly like = input<'card' | 'row' | 'tile'>('card');
  readonly count = input(1);

  protected readonly places = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index),
  );
}
