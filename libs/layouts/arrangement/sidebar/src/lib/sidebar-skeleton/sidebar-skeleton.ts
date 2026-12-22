import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-sidebar-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      wideColumns="minmax(0, 1fr) min(300px, 45%)"
      wideFirst="span 20"
      [heights]="['300px', '60px']"
    />
  `,
})
export class SidebarSkeleton {
  readonly count = input(3);
}
