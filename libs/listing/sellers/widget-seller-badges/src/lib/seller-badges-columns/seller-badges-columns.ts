import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SellerBadgesTag } from '../seller-badges-tag';

/** Plain words in narrow columns, for long lists. */
@Component({
  selector: 'listing-seller-badges-columns',
  imports: [TextPipe],
  template: `<ul>
    @for (tag of tags(); track tag.name) {
      <li>{{ tag.name | text }}</li>
    }
  </ul>`,
  styles: `
    ul {
      margin: 0;
      padding-inline-start: calc(var(--space) * 5);
      columns: 10rem;
    }
    li {
      break-inside: avoid;
      padding-block: calc(var(--space) / 2);
    }
    li::marker {
      color: var(--color-primary);
    }
  `,
})
export class SellerBadgesColumns {
  readonly tags = input.required<readonly SellerBadgesTag[]>();
}
