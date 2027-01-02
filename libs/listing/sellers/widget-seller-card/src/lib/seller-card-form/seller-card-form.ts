import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerCardLetterForm } from '../seller-card-letter-form/seller-card-letter-form';

/** A form right on the page, for people with and without an account. */
@Component({
  selector: 'listing-seller-card-form',
  imports: [SellerCardLetterForm, TextPipe],
  template: `<section>
    <h2>{{ 'Contact' | text }}</h2>
    <div>
      <p>{{ 'Write to the seller' | text }}</p>
      <listing-seller-card-letter-form
        [sellerId]="seller().id"
        [listingId]="listingId()"
        [privacyAt]="privacyAt()"
      />
    </div>
  </section>`,
  styles: `
    section {
      overflow: hidden;
      border-radius: var(--radius-card, var(--radius));
      background: color-mix(
        in srgb,
        var(--color-text) 5%,
        var(--color-background)
      );
    }
    h2 {
      margin: 0;
      padding: calc(var(--space) * 2) calc(var(--space) * 4);
      background: var(--color-primary);
      color: var(--color-on-primary);
      font: 700 1.75rem / 1.2 var(--font-heading);
      text-align: center;
    }
    div {
      padding: calc(var(--space) * 6);
    }
    p {
      margin: 0 0 calc(var(--space) * 5);
      font: 600 1rem / 1.3 var(--font-heading);
      text-align: center;
    }
  `,
})
export class SellerCardForm {
  readonly seller = input.required<Seller>();
  readonly listingId = input<string>();
  readonly privacyAt = input('');
}
