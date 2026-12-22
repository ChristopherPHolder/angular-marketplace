import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-workspace-list-and-detail-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'toolbar toolbar toolbar' 56px
        'menu list detail' 1fr
        / 200px 380px 1fr
      "
      phone="'toolbar' 56px 'list' 1fr / 100%"
      [gap]="2"
      [looks]="{ toolbar: 'flat', menu: 'lines', list: 'rows', detail: 'flat' }"
    />
  `,
})
export class ListAndDetailSkeleton {}
