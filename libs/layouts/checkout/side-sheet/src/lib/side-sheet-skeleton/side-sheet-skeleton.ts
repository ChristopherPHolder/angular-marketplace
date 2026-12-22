import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-checkout-side-sheet-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'. main' 1fr '. summary' 140px / 1fr min(560px, 60%)"
      phone="'.' 18dvh 'main' 1fr 'summary' 100px / 100%"
    />
  `,
})
export class SideSheetSkeleton {}
