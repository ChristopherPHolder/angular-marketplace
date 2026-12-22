import { Component } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-sticky-bar-skeleton',
  imports: [ItemsSkeleton],
  template: ` <core-items-skeleton [count]="1" [heights]="['64px']" /> `,
})
export class StickyBarSkeleton {}
