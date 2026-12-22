import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-details-compact-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="media" shape="block" />
        <ds-skeleton class="summary" shape="block" />
        <ds-skeleton class="main" shape="block" />
        <ds-skeleton class="side" shape="block" />
        <ds-skeleton class="actions" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './compact-skeleton.scss',
})
export class CompactSkeleton {}
