import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-resizable-panes-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton
      [count]="count()"
      [columns]="'repeat(' + count() + ', 85%)'"
      [heights]="['320px']"
      [wideColumns]="'repeat(' + count() + ', 1fr)'"
    />
  `,
})
export class ResizablePanesSkeleton {
  readonly count = input(2);
}
