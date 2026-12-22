import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-results-split-map-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'summary map' 64px 'list map' 1fr / 1fr 1fr"
      phone="'map' 1fr 'list' 50dvh / 100%"
      [looks]="{ map: 'flat', list: 'cards' }"
    />
  `,
})
export class SplitMapSkeleton {}
