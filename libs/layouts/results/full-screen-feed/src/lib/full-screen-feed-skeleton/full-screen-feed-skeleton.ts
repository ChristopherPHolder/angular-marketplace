import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-results-full-screen-feed-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'filters feed' 1fr / 280px minmax(0, 760px)"
      phone="'feed' 1fr / 100%"
      [gap]="8"
      [looks]="{ filters: 'lines' }"
    />
  `,
})
export class FullScreenFeedSkeleton {}
