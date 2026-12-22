import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-landing-link-hub-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        '. . . .' 1fr
        '. who links .' 520px
        '. . . .' 1fr
        / 1fr minmax(0, 360px) minmax(0, 560px) 1fr
      "
      phone="
        '. . .' calc(var(--space) * 6)
        '. who .' 120px
        '. links .' 1fr
        / calc(var(--space) * 4) 1fr calc(var(--space) * 4)
      "
      [looks]="{ links: 'rows' }"
    />
  `,
})
export class LinkHubSkeleton {}
