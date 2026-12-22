import { Component, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Card } from '@marketplace/design-system/card';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerSummary } from '@marketplace/entities/seller/ui';

/** The facts, beside the page or below it where there is little room. */
@Component({
  selector: 'listing-seller-profile-page-summary',
  imports: [Card, SellerSummary, TextPipe],
  template: `<ds-card>
    <h2>{{ 'At a glance' | text }}</h2>
    <entity-seller-summary [seller]="seller()" />
  </ds-card>`,
  styles: `
    h2 {
      margin: 0 0 calc(var(--space) * 3);
      font-family: var(--font-heading);
      font-size: 1.125rem;
    }
  `,
})
export class SellerProfilePageSummary {
  readonly seller = input.required<Seller>();
}
