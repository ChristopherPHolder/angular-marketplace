import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-columns-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      columns="repeat(auto-fit, minmax(min(100%, 280px), 1fr))"
      [gap]="6"
      [heights]="['200px']"
    />
  `,
})
export class ColumnsSkeleton {
  readonly count = input(2);
}
