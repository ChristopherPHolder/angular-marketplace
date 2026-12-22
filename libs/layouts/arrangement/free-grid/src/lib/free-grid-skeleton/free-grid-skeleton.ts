import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-free-grid-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      wideColumns="2fr 1fr"
      [heights]="['110px']"
    />
  `,
})
export class FreeGridSkeleton {
  readonly count = input(5);
}
