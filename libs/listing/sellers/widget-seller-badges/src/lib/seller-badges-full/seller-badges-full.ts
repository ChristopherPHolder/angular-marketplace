import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Icon } from '@marketplace/design-system/icon';
import { SellerBadgesTag } from '../seller-badges-tag';

/** Every word with a mark in front, spread over the width. */
@Component({
  selector: 'listing-seller-badges-full',
  imports: [Icon, TextPipe],
  template: `<ul>
    @for (tag of tags(); track tag.name) {
      <li><ds-icon name="success" /> {{ tag.name | text }}</li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 12rem), 1fr));
      gap: calc(var(--space) * 3);
    }
    li {
      display: flex;
      align-items: center;
      gap: calc(var(--space) * 2);
    }
    ds-icon {
      flex: none;
      color: var(--color-primary);
    }
  `,
})
export class SellerBadgesFull {
  readonly tags = input.required<readonly SellerBadgesTag[]>();
}
