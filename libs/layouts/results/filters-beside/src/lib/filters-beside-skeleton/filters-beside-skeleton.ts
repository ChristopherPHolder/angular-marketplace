import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-results-filters-beside-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'summary summary' 48px 'filters main' 1fr / 272px 1fr"
      phone="'summary' 56px 'main' 1fr / 100%"
      [looks]="{ filters: 'lines', main: 'cards' }"
    />
  `,
})
export class FiltersBesideSkeleton {}
