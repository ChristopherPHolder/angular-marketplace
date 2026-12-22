import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'listing-ownership-timeline-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    @for (row of [1, 2, 3, 4, 5]; track row) {
      <ds-skeleton shape="block" height="2rem" />
    }
  </ds-skeleton-group>`,
})
export class OwnershipTimelineSkeleton {}
