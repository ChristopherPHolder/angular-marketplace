import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-details-tabs-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'media summary' 48dvh
        'tabs .' 52px
        'main main' 1fr
        / 1.3fr 1fr
      "
      phone="'media' 75vw 'summary' 72px 'tabs' 48px 'main' 1fr / 100%"
      [looks]="{ summary: 'lines', tabs: 'pill', main: 'lines' }"
    />
  `,
})
export class TabsSkeleton {}
