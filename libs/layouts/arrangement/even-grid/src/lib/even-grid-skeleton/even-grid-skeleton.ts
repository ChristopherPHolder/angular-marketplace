import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-even-grid-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      columns="repeat(auto-fill, minmax(min(220px, 45%), 1fr))"
      [gap]="3"
      [heights]="['160px']"
    />
  `,
})
export class EvenGridSkeleton {
  readonly count = input(8);
}
