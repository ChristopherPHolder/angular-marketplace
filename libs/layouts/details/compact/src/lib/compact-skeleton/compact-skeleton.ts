import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-details-compact-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'media summary summary' 104px
        'main main side' 1fr
        / 104px 1fr 1fr
      "
      phone="
        'media summary' 104px
        'actions actions' 48px
        'main main' 1fr
        / 104px 1fr
      "
      [gap]="3"
      [looks]="{ main: 'rows' }"
    />
  `,
})
export class CompactSkeleton {}
