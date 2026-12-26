import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-card-wall-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      wideColumns="repeat(4, minmax(0, 1fr))"
      [count]="count()"
      [columns]="'repeat(' + count() + ', 78%)'"
      [heights]="['400px']"
    />
  `,
})
export class CardWallSkeleton {
  readonly count = input(8);
}
