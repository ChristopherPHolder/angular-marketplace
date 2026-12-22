import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-details-two-columns-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="media" shape="block" />
        <ds-skeleton class="summary" [lines]="8" />
        <ds-skeleton class="actions" shape="block" />
        <ds-skeleton class="main" [lines]="8" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './two-columns-skeleton.scss',
})
export class TwoColumnsSkeleton {}
