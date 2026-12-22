import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-workspace-table-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'toolbar' 52px 'table' 1fr 'detail' 28dvh / 100%"
      phone="'toolbar' 96px 'table' 1fr 'detail' 28dvh / 100%"
      [gap]="1"
      [looks]="{ toolbar: 'flat', table: 'rows', detail: 'flat' }"
    />
  `,
})
export class TableSkeleton {}
