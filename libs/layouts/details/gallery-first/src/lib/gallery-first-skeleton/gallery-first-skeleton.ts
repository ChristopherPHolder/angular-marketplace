import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-details-gallery-first-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'media media media' 70dvh
        '. summary .' 88px
        '. main .' 1fr
        / 1fr minmax(0, 1200px) 1fr
      "
      phone="'media' 70dvh 'summary' 88px 'main' 1fr / 100%"
      [looks]="{ media: 'flat', main: 'lines' }"
    />
  `,
})
export class GalleryFirstSkeleton {}
