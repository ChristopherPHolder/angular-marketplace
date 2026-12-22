import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'listing-availability-calendar-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    <ds-skeleton shape="block" ratio="16 / 9" />
  </ds-skeleton-group>`,
})
export class AvailabilityCalendarSkeleton {}
