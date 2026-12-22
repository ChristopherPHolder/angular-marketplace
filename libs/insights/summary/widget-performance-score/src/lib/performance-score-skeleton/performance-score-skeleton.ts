import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'insights-performance-score-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    <div class="row">
      <ds-skeleton shape="circle" width="3rem" height="3rem" />
      <ds-skeleton [lines]="2" />
    </div>
  </ds-skeleton-group>`,
  styles: `
    .row {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: calc(var(--space) * 3);
      align-items: center;
    }
  `,
})
export class PerformanceScoreSkeleton {}
