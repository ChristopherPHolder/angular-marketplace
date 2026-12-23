import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seller } from '@marketplace/entities/seller/model';

/** What there is to know about this seller. */
@Component({
  selector: 'seller-relations-seller-account-file-page-story',
  imports: [TextPipe],
  template: `@if (seller().about; as about) {
    <section>
      <h2>{{ 'About' | text }}</h2>
      <p>{{ about }}</p>
    </section>
  } `,
  styles: `
    :host {
      display: grid;
      gap: calc(var(--space) * 6);
    }
    h2 {
      margin: 0 0 calc(var(--space) * 2);
      font-family: var(--font-heading);
      font-size: 1.25rem;
    }
    p {
      max-inline-size: 68ch;
      margin: 0;
      line-height: 1.6;
      white-space: pre-line;
    }
  `,
})
export class SellerAccountFilePageStory {
  readonly seller = input.required<Seller>();
}
