import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-masonry-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      columns="repeat(auto-fit, minmax(min(100%, 280px), 1fr))"
      [heights]="['240px', '140px', '140px', '240px', '140px']"
    />
  `,
})
export class MasonrySkeleton {
  readonly count = input(6);
}
