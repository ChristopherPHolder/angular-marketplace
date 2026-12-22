import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-checkout-steps-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'progress step order' 480px '. . .' 1fr / 200px 1fr 300px"
      phone="'progress' 48px 'step' 1fr 'order' 60px / 100%"
      [gap]="8"
      [looks]="{ progress: 'rows', order: 'lines' }"
    />
  `,
})
export class StepsSkeleton {}
