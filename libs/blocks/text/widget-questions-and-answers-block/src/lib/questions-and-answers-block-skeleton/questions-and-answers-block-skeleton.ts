import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'blocks-questions-and-answers-block-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    <ds-skeleton width="40%" height="1.5rem" shape="block" />
    <ds-skeleton [lines]="4" />
  </ds-skeleton-group>`,
})
export class QuestionsAndAnswersBlockSkeleton {}
