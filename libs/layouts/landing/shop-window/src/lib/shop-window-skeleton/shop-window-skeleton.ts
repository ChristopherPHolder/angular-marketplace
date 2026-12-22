import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-landing-shop-window-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'hero hero hero' 60dvh
        '. main .' 1fr
        / 1fr minmax(0, 1240px) 1fr
      "
      phone="'hero' 60dvh 'main' 1fr / 100%"
      [looks]="{ hero: 'flat', main: 'cards' }"
    />
  `,
})
export class ShopWindowSkeleton {}
