import { Component, input } from '@angular/core';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionCard } from '@marketplace/entities/promotion/ui';

/** The promotions beside each other, as many as fit. */
@Component({
  selector: 'purchase-vouchers-page-cards',
  imports: [PromotionCard],
  template: `<ul>
    @for (promotion of items(); track promotion.id) {
      <li>
        <entity-promotion-card [promotion]="promotion" />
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
export class VouchersPageCards {
  readonly items = input.required<readonly Promotion[]>();
}
