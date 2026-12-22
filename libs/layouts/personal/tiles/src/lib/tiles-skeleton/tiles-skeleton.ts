import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-personal-tiles-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'header header menu' 220px
        'main main side' 200px
        'main main .' 1fr
        / 1fr 1fr 1fr
      "
      phone="'header' 160px 'menu' 110px 'side' 110px 'main' 1fr / 100%"
      [looks]="{ main: 'rows' }"
    />
  `,
})
export class TilesSkeleton {}
