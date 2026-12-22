import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-landing-magazine-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="cover" shape="block" />
        <ds-skeleton class="stories" [lines]="8" />
        <ds-skeleton class="main" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './magazine-skeleton.scss',
})
export class MagazineSkeleton {}
