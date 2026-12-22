import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-bento-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      wideColumns="repeat(4, 1fr)"
      wideFirst="span 2 / span 2"
      [heights]="['260px', '100px']"
    />
  `,
})
export class BentoSkeleton {
  readonly count = input(5);
}
