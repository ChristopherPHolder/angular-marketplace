import { Component } from '@angular/core';
import { PageSkeleton } from '@marketplace/core/layout/ui';

@Component({
  selector: 'layout-checkout-conversation-skeleton',
  imports: [PageSkeleton],
  template: `
    <core-page-skeleton
      desktop="
        '. says says order .' 88px
        '. . answer . .' 320px
        '. . . . .' 1fr
        / 1fr minmax(0, 260px) minmax(0, 420px) minmax(0, 280px) 1fr
      "
      phone="
        '. .' 1fr
        'says .' 72px
        'order .' 140px
        'answer answer' 40dvh
        / 78% 1fr
      "
      [looks]="{ answer: 'rows' }"
    />
  `,
})
export class ConversationSkeleton {}
