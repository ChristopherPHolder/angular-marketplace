import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-details-two-columns-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'media summary' 40dvh
        'media actions' 56px
        '. main' 1fr
        / 1fr 1fr
      "
      phone="'media' 100vw 'summary' 1fr 'actions' 72px / 100%"
      [looks]="{ summary: 'lines', actions: 'flat', main: 'lines' }"
    />
  `,
})
export class TwoColumnsSkeleton {}
