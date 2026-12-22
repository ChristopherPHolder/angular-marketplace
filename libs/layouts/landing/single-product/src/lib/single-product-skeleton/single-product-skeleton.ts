import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-landing-single-product-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'product .' 14dvh 'product story' 1fr / 1fr 1fr"
      phone="'product' 88dvh 'story' 1fr / 100%"
      [gap]="8"
      [looks]="{ product: 'flat', story: 'lines' }"
    />
  `,
})
export class SingleProductSkeleton {}
