import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-landing-search-first-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        '. . .' 32px
        '. search .' 52dvh
        '. . .' 64px
        '. main .' 1fr
        / 1fr minmax(0, 1120px) 1fr
      "
      phone="'search' 45dvh 'main' 1fr / 100%"
      [looks]="{ main: 'cards' }"
    />
  `,
})
export class SearchFirstSkeleton {}
