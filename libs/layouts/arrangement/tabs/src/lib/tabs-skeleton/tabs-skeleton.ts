import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-tabs-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton [count]="count()" [heights]="['44px', '280px']" />
  `,
})
export class TabsSkeleton {
  readonly count = input(2);
}
