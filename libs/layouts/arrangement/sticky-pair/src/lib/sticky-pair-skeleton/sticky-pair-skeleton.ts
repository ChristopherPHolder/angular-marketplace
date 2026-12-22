import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-sticky-pair-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      wideColumns="1fr 1fr"
      wideFirst="span 20"
      [heights]="['clamp(200px, 50cqi, 420px)', '200px']"
    />
  `,
})
export class StickyPairSkeleton {
  readonly count = input(3);
}
