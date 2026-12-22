import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-results-filters-on-top-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'summary' 64px 'filters' 60px 'main' 1fr / 100%"
      phone="'summary' 56px 'filters' 48px 'main' 1fr / 100%"
      [looks]="{ filters: 'flat', main: 'cards' }"
    />
  `,
})
export class FiltersOnTopSkeleton {}
