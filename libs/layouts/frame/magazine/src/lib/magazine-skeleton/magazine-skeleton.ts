import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-magazine-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        '. masthead masthead .' 120px
        '. sections sections .' 52px
        '. main aside .' 1fr
        / 1fr minmax(0, 900px) 248px 1fr
      "
      phone="'masthead' 72px 'sections' 48px 'main' 1fr / 100%"
      [gap]="6"
      [looks]="{ main: 'lines' }"
    />
  `,
})
export class MagazineSkeleton {}
