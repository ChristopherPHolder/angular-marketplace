import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Stands in for the layout while it loads, so nothing jumps when it arrives. */
@Component({
  selector: 'layout-checkout-steps-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `
    <ds-skeleton-group [label]="'Loading the page' | text">
      <div>
        <ds-skeleton class="progress" shape="block" />
        <ds-skeleton class="step" shape="block" />
        <ds-skeleton class="order" [lines]="8" />
      </div>
    </ds-skeleton-group>
  `,
  styleUrl: './steps-skeleton.scss',
})
export class StepsSkeleton {}
