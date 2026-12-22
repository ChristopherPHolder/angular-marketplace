import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-side-menu-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'menu main aside' 1fr / 272px 1fr 300px"
      phone="'menu' 56px 'main' 1fr / 100%"
      [looks]="{ menu: 'flat', main: 'lines' }"
    />
  `,
})
export class SideMenuSkeleton {}
