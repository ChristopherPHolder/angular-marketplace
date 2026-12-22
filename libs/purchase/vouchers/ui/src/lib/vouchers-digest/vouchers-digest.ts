import { Component, input } from '@angular/core';
import { NumberPipe, TextPipe } from '@marketplace/core/localization/ui';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';

/** How many promotions there are, and which came last. Fits in a corner. */
@Component({
  selector: 'purchase-vouchers-digest',
  imports: [NumberPipe, PromotionTitlePipe, TextPipe],
  template: `<p class="total">
      <strong>{{ total() | number }}</strong>
      {{ 'promotions' | text }}
    </p>
    @if (newest().length) {
      <ul>
        @for (promotion of newest(); track promotion.id) {
          <li>{{ promotion | promotionTitle }}</li>
        }
      </ul>
    }`,
  styles: `
    .total {
      margin: 0;
      color: var(--color-text-muted);
    }
    strong {
      display: block;
      color: var(--color-text);
      font-family: var(--font-heading);
      font-size: 2rem;
      line-height: 1.1;
    }
    ul {
      display: grid;
      gap: var(--space);
      margin: calc(var(--space) * 3) 0 0;
      padding: 0;
      list-style: none;
      font-size: 0.875rem;
    }
    li {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
  `,
})
export class VouchersDigest {
  readonly total = input.required<number>();
  readonly newest = input<readonly Promotion[]>([]);
}
