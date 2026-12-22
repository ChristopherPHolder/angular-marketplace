import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-accordion-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      [gap]="2"
      [heights]="['200px', '52px']"
    />
  `,
})
export class AccordionSkeleton {
  readonly count = input(4);
}
