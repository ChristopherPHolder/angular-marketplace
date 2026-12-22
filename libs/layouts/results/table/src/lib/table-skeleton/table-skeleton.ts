import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-results-table-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'filters filters' 52px 'main map' 1fr / 1fr 26%"
      phone="'filters' 52px 'main' 1fr / 100%"
      [gap]="2"
      [looks]="{ main: 'rows' }"
    />
  `,
})
export class TableSkeleton {}
