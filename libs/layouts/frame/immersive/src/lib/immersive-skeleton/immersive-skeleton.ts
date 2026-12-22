import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-frame-immersive-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'main' 1fr / 100%"
      phone="'main' 1fr / 100%"
      [looks]="{ main: 'flat' }"
    />
  `,
})
export class ImmersiveSkeleton {}
