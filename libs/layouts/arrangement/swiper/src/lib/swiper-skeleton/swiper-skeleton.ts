import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-swiper-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      [columns]="'repeat(' + count() + ', 80%)'"
      [heights]="['240px']"
      [wideColumns]="
        'repeat(' + count() + ', calc((100% - var(--space) * 12) / 4))'
      "
    />
  `,
})
export class SwiperSkeleton {
  readonly count = input(5);
}
