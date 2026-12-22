import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-checkout-accordion-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="summary" shape="block" />
        <ds-skeleton class="main" shape="block" />
        <ds-skeleton class="trust" shape="block" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './accordion-skeleton.scss',
})
export class AccordionSkeleton {}
