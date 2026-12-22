import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-results-split-map-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="summary" shape="block" />
        <ds-skeleton class="map" shape="block" />
        <ds-skeleton class="list" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './split-map-skeleton.scss',
})
export class SplitMapSkeleton {}
