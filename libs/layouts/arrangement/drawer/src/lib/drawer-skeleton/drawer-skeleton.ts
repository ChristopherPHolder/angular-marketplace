import { Component } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-drawer-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <!-- Closed at first, so only its button is there. -->
    <core-items-skeleton
      columns="minmax(0, 160px)"
      [count]="1"
      [heights]="['48px']"
    />
  `,
})
export class DrawerSkeleton {}
