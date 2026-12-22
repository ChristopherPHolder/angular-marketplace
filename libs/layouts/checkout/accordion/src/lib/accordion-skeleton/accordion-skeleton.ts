import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-checkout-accordion-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        '. summary .' 68px
        '. main .' 420px
        '. trust .' 68px
        '. . .' 1fr
        / 1fr minmax(0, 720px) 1fr
      "
      phone="'summary' 60px 'main' 1fr 'trust' 60px / 100%"
      [gap]="3"
    />
  `,
})
export class AccordionSkeleton {}
