import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { SellerBadgesTag } from '../seller-badges-tag';

/** Written out, for a quiet page. */
@Component({
  selector: 'listing-seller-badges-sentence',
  imports: [TextPipe],
  template: `<p>
    @for (tag of tags(); track tag.name) {
      <span>{{ tag.name | text }}</span>
    }
  </p>`,
  styles: `
    p {
      margin: 0;
      line-height: 1.7;
    }
    span:not(:last-child)::after {
      content: ' ·';
      color: var(--color-text-muted);
    }
  `,
})
export class SellerBadgesSentence {
  readonly tags = input.required<readonly SellerBadgesTag[]>();
}
