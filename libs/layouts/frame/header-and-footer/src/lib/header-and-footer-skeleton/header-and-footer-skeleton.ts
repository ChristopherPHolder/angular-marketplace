import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-frame-header-and-footer-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="header" shape="block" />
        <ds-skeleton class="main" shape="block" />
        <ds-skeleton class="aside" shape="block" />
        <ds-skeleton class="footer" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './header-and-footer-skeleton.scss',
})
export class HeaderAndFooterSkeleton {}
