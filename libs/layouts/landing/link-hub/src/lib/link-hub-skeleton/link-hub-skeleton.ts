import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-landing-link-hub-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="who" shape="block" />
        <ds-skeleton class="links" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './link-hub-skeleton.scss',
})
export class LinkHubSkeleton {}
