import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Button } from '@marketplace/design-system/button';
import { Link } from '@marketplace/design-system/link';
import { Rating } from '@marketplace/design-system/rating';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerTitlePipe } from '@marketplace/entities/seller/ui';

/** Name and stars on one line. */
@Component({
  selector: 'listing-seller-card-compact',
  imports: [
    Avatar,
    Button,
    Link,
    MarketLink,
    Rating,
    SellerTitlePipe,
    TextPipe,
  ],
  template: `<div class="line">
    <ds-avatar
      size="medium"
      [name]="seller() | sellerTitle"
      [image]="seller().logo?.src ?? ''"
    />
    <div>
      <a dsLink [coreMarketLink]="'listing/sellers/' + seller().id">{{
        seller() | sellerTitle
      }}</a>
      <span class="rating"
        ><ds-rating
          [value]="seller().rating"
          [label]="
            '{rating} out of 5 stars' | text: { rating: seller().rating }
          "
        />
        {{ '{count} reviews' | text: { count: seller().reviews } }}</span
      >
    </div>
    @if (canWrite()) {
      <button
        type="button"
        dsButton
        variant="ghost"
        size="small"
        (click)="asked.emit()"
      >
        {{ 'Write a message' | text }}
      </button>
    }
  </div>`,
  styles: `
    .line {
      display: grid;
      grid-template-columns: auto 1fr auto;
      align-items: center;
      gap: calc(var(--space) * 3);
    }
    a {
      font: 600 1.125rem var(--font-heading);
    }
    .rating {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 2);
      color: var(--color-text-muted);
      font-size: 0.875rem;
    }
  `,
})
export class SellerCardCompact {
  readonly seller = input.required<Seller>();
  readonly canWrite = input.required<boolean>();
  readonly asked = output<void>();
}
