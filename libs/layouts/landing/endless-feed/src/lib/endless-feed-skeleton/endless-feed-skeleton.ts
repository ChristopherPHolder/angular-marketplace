import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-landing-endless-feed-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'extra hero .' 180px
        '. feed .' 1fr
        / 1fr minmax(0, 620px) 1fr
      "
      phone="'hero' 120px 'feed' 1fr / 100%"
      [looks]="{ feed: 'cards' }"
    />
  `,
})
export class EndlessFeedSkeleton {}
