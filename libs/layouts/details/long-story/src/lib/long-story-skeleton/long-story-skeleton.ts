import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-details-long-story-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'media media media' 64dvh
        '. opening .' 120px
        '. story .' 1fr
        / 1fr minmax(0, 640px) 1fr
      "
      phone="'media' 80vw 'opening' 120px 'story' 1fr / 100%"
      [gap]="8"
      [looks]="{ media: 'flat', story: 'lines' }"
    />
  `,
})
export class LongStorySkeleton {}
