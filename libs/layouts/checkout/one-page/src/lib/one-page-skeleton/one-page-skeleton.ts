import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-checkout-one-page-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'main summary' 1fr / 1.25fr 1fr"
      phone="'summary' 56px 'main' 1fr / 100%"
      [looks]="{ main: 'rows', summary: 'flat' }"
    />
  `,
})
export class OnePageSkeleton {}
