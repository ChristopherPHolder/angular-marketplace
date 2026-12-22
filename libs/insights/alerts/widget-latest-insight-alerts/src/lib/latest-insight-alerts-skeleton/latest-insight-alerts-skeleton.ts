import { Component } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Skeleton, SkeletonGroup } from '@marketplace/design-system/skeleton';

/** Keeps the place free while the rest loads. */
@Component({
  selector: 'insights-latest-insight-alerts-skeleton',
  imports: [Skeleton, SkeletonGroup, TextPipe],
  template: `<ds-skeleton-group [label]="'Loading' | text">
    <div class="grid">
      @for (card of [1, 2, 3, 4]; track card) {
        <ds-skeleton shape="block" ratio="1" />
      }
    </div>
  </ds-skeleton-group>`,
  styles: `
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
      gap: calc(var(--space) * 4);
    }
  `,
})
export class LatestInsightAlertsSkeleton {}
