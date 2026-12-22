import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-personal-timeline-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'header header header' 88px
        'side line main' 1fr
        / 1fr 4px 2fr
      "
      phone="'header header' 88px 'line main' 1fr / 4px 1fr"
      [looks]="{ side: 'lines', main: 'rows' }"
    />
  `,
})
export class TimelineSkeleton {}
