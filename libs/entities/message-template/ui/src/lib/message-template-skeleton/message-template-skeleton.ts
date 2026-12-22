import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Holds the place of messages that are still loading, in the size they will have. */
@Component({
  selector: 'entity-message-template-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  templateUrl: './message-template-skeleton.html',
  styleUrl: './message-template-skeleton.scss',
})
export class MessageTemplateSkeleton {
  /** Which view is coming. */
  readonly like = input<'card' | 'row' | 'tile'>('card');
  readonly count = input(1);

  protected readonly places = computed(() =>
    Array.from({ length: this.count() }, (_, index) => index),
  );
}
