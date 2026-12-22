import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-steps-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton [count]="count()" [heights]="['44px', '280px']" />
  `,
})
export class StepsSkeleton {
  readonly count = input(2);
}
