import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { User } from '@marketplace/entities/user/model';
import { UserTitlePipe } from '@marketplace/entities/user/ui';

/** Tells one of the people from the others. */
@Component({
  selector: 'returns-center-flagged-returners-page-item',
  imports: [Image, MarketLink, UserTitlePipe],
  template: `<ds-image [src]="user().picture?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'returns-center/abuse-screening/return-risk-case/' + user().id
        "
        >{{ user() | userTitle }}</a
      >
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class FlaggedReturnersPageItem {
  readonly user = input.required<User>();
}
