import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-details-sticky-summary-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'media summary' 56dvh 'main .' 1fr / minmax(0, 1fr) 384px"
      phone="'media' 75vw 'summary' 72px 'main' 1fr / 100%"
      [gap]="8"
      [looks]="{ main: 'lines' }"
    />
  `,
})
export class StickySummarySkeleton {}
