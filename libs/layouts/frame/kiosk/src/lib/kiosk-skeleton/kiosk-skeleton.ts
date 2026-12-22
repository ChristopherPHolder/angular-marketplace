import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-kiosk-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'header header' 96px 'menu main' 1fr / 26vw 1fr"
      phone="'header' 64px 'main' 1fr 'menu' 30dvh / 100%"
      [looks]="{ header: 'flat', menu: 'flat', main: 'cards' }"
    />
  `,
})
export class KioskSkeleton {}
