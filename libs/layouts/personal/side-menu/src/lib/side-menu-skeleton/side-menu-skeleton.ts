import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-personal-side-menu-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'header .' 72px 'menu main' 1fr / 256px 1fr"
      phone="'header' 80px 'menu' 52px 'main' 1fr / 100%"
      [looks]="{ menu: 'lines', main: 'rows' }"
    />
  `,
})
export class SideMenuSkeleton {}
