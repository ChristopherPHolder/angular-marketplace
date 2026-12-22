import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-workspace-list-and-detail-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="toolbar" shape="block" />
        <ds-skeleton class="menu" [lines]="8" />
        <ds-skeleton class="list" shape="block" />
        <ds-skeleton class="detail" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './list-and-detail-skeleton.scss',
})
export class ListAndDetailSkeleton {}
