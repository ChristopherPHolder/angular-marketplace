import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-dashboard-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'menu header header' 56px
        'menu main aside' 1fr
        / 232px 1fr 320px
      "
      phone="'header' 56px 'menu' 52px 'main' 1fr / 100%"
      [gap]="3"
      [looks]="{ main: 'rows' }"
    />
  `,
})
export class DashboardSkeleton {}
