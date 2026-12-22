import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-bottom-tabs-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'tabs header header' 64px
        'tabs main aside' 1fr
        / 96px 1fr 288px
      "
      phone="'header' 56px 'main' 1fr 'tabs' 64px / 100%"
      [looks]="{ tabs: 'flat', header: 'flat', main: 'cards' }"
    />
  `,
})
export class BottomTabsSkeleton {}
