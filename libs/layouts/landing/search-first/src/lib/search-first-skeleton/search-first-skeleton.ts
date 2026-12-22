import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-landing-search-first-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="search" shape="block" />
        <ds-skeleton class="main" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './search-first-skeleton.scss',
})
export class SearchFirstSkeleton {}
