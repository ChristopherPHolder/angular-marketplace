import { Component, input } from '@angular/core';
import { ItemsSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-scroll-scenes-skeleton',
  imports: [ItemsSkeleton],
  template: `
    <core-items-skeleton [count]="count()" [gap]="8" [heights]="['60vh']" />
  `,
  styles: `
    @media (width >= 48rem) {
      :host {
        display: block;
        padding-inline-start: 200px;
      }
    }
  `,
})
export class ScrollScenesSkeleton {
  readonly count = input(2);
}
