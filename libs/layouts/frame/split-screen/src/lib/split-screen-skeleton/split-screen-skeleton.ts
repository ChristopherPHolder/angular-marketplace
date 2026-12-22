import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-split-screen-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'header aside' 68px 'main aside' 1fr / 1fr 1fr"
      phone="'header' 60px 'aside' 45dvh 'main' 1fr / 100%"
      [gap]="3"
      [looks]="{ aside: 'flat', main: 'lines' }"
    />
  `,
})
export class SplitScreenSkeleton {}
