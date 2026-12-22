import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-stack-skeleton',
  imports: [ItemsSkeleton],
  template: ` <core-items-skeleton [count]="count()" [heights]="['100px']" /> `,
})
export class StackSkeleton {
  readonly count = input(3);
}
