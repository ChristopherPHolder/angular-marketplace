import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-workspace-dashboard-grid-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="toolbar" shape="block" />
        <ds-skeleton class="one" shape="block" />
        <ds-skeleton class="two" shape="block" />
        <ds-skeleton class="three" shape="block" />
        <ds-skeleton class="detail" shape="block" />
        <ds-skeleton class="chart" shape="block" />
        <ds-skeleton class="list" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './dashboard-grid-skeleton.scss',
})
export class DashboardGridSkeleton {}
