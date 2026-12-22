import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-personal-tabs-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="'header .' 96px 'tabs .' 48px 'main main' 1fr / 360px 1fr"
      phone="'header' 96px 'tabs' 48px 'main' 1fr / 100%"
      [gap]="3"
      [looks]="{ main: 'rows' }"
    />
  `,
})
export class TabsSkeleton {}
