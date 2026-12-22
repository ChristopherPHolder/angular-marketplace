import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';
import { MetricSkeleton } from '@marketplace/entities/metric/ui';

/** The shape of the page while it loads. */
@Component({
  selector: 'insights-listing-visibility-page-skeleton',
  imports: [MetricSkeleton, Skeleton, SkeletonGroup, TextPipe],
  template: `<entity-metric-skeleton like="row" [count]="1" />
    <ds-skeleton-group [label]="'Loading' | text">
      <ds-skeleton shape="block" ratio="16 / 7" />
      <ds-skeleton [lines]="4" />
    </ds-skeleton-group>`,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
  `,
})
export class ListingVisibilityPageSkeleton {}
