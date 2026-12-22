import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-workspace-board-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        'toolbar toolbar toolbar toolbar' 60px
        'one two three four' 70dvh
        '. . . .' 1fr
        / 1fr 1fr 1fr 1fr
      "
      phone="'toolbar toolbar' 96px 'one two' 1fr / 82vw 1fr"
      [looks]="{ toolbar: 'flat' }"
    />
  `,
})
export class BoardSkeleton {}
