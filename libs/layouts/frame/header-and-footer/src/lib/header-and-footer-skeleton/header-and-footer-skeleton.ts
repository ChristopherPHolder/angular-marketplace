import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-header-and-footer-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'header header header header' 72px
        '. main aside .' 1fr
        'footer footer footer footer' 160px
        / 1fr minmax(0, 960px) 240px 1fr
      "
      phone="'header' 56px 'main' 1fr 'footer' 120px / 100%"
      [looks]="{ header: 'flat', main: 'cards', footer: 'flat' }"
    />
  `,
})
export class HeaderAndFooterSkeleton {}
