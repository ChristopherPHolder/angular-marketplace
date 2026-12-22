import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-details-split-screen-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'media text' 1fr / 1fr 1fr"
      phone="'media' 46dvh 'text' 1fr / 100%"
      [gap]="8"
      [looks]="{ media: 'flat', text: 'lines' }"
    />
  `,
})
export class SplitScreenSkeleton {}
