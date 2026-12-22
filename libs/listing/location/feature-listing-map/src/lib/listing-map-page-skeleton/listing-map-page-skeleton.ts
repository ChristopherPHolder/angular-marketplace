import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** A map to come. */
@Component({
  selector: 'listing-listing-map-page-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text"
    ><ds-skeleton shape="block" height="28rem"
  /></ds-skeleton-group>`,
})
export class ListingMapPageSkeleton {}
