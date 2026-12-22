import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-workspace-dashboard-grid-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'toolbar toolbar toolbar toolbar' 96px
        'one two three detail' 120px
        'chart chart chart detail' 280px
        'list list list detail' 1fr
        / 1fr 1fr 1fr 320px
      "
      phone="
        'toolbar toolbar' 96px
        'one two' 100px
        'chart chart' 220px
        'list list' 1fr
        / 1fr 1fr
      "
      [looks]="{ toolbar: 'flat', list: 'rows' }"
    />
  `,
})
export class DashboardGridSkeleton {}
