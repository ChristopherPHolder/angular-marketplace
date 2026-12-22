import { Component, input } from '@angular/core';
import { Image } from '@marketplace/design-system/image';
import { User } from '@marketplace/entities/user/model';
import { UserTitlePipe } from '@marketplace/entities/user/ui';

/** Tells one of the people from the others. */
@Component({
  selector: 'insights-repeat-buyers-page-item',
  imports: [Image, UserTitlePipe],
  template: `<ds-image [src]="user().picture?.src" alt="" />
    <div>
      <strong>{{ user() | userTitle }}</strong>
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
    strong {
      color: inherit;
      font-weight: 600;
    }
  `,
})
export class RepeatBuyersPageItem {
  readonly user = input.required<User>();
}
