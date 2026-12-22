import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-embedded-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'header header' 48px 'main aside' 360px / 1fr 220px"
      phone="'header' 48px 'main' 320px / 100%"
      height="0"
      [gap]="2"
      [looks]="{ header: 'flat', main: 'cards' }"
    />
  `,
})
export class EmbeddedSkeleton {}
