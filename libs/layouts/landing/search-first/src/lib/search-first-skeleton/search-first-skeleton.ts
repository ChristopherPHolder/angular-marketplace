import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-landing-search-first-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        '. . .' 20dvh
        '. search .' 64px
        '. . .' 16dvh
        'main main main' 1fr
        / 1fr minmax(0, 760px) 1fr
      "
      phone="'main' 1fr 'search' 96px / 100%"
      [looks]="{ main: 'cards' }"
    />
  `,
})
export class SearchFirstSkeleton {}
