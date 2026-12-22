import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-details-long-story-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="media" shape="block" />
        <ds-skeleton class="opening" shape="block" />
        <ds-skeleton class="story" [lines]="8" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './long-story-skeleton.scss',
})
export class LongStorySkeleton {}
