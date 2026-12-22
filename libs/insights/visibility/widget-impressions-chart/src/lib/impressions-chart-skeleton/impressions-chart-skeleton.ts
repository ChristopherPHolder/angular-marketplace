import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'insights-impressions-chart-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    <ds-skeleton width="30%" />
    <ds-skeleton shape="block" height="16rem" />
  </ds-skeleton-group>`,
})
export class ImpressionsChartSkeleton {}
