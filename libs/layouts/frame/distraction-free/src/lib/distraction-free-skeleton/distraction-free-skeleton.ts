import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-distraction-free-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'. header .' 48px '. main .' 1fr / 1fr minmax(0, 640px) 1fr"
      phone="
        '. header .' 44px
        '. main .' 1fr
        / calc(var(--space) * 2) 1fr calc(var(--space) * 2)
      "
      [gap]="8"
      [looks]="{ header: 'pill', main: 'lines' }"
    />
  `,
})
export class DistractionFreeSkeleton {}
