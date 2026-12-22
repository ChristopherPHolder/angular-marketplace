import { Component, input } from '@angular/core';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerCard } from '@marketplace/entities/seller/ui';

/** The sellers beside each other, as many as fit. */
@Component({
  selector: 'listing-seller-directory-page-cards',
  imports: [SellerCard],
  template: `<ul>
    @for (seller of items(); track seller.id) {
      <li>
        <entity-seller-card
          [seller]="seller"
          [link]="'listing/sellers/' + seller.id"
        />
      </li>
    }
  </ul>`,
  styles: `
    ul {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 16rem), 1fr));
      gap: calc(var(--space) * 5);
      margin: 0;
      padding: 0;
      list-style: none;
    }
  `,
})
export class SellerDirectoryPageCards {
  readonly items = input.required<readonly Seller[]>();
}
