import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Review } from '@marketplace/entities/review/model';
import { ReviewTitlePipe } from '@marketplace/entities/review/ui';

/** Tells one of the reviews from the others, and what it says. */
@Component({
  selector: 'field-service-visit-ratings-page-item',
  imports: [Image, Link, MarketLink, ReviewTitlePipe],
  template: `<ds-image [src]="review().pictures[0]?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'field-service/customer-ratings/visit-rating/' + review().id
        "
        >{{ review() | reviewTitle }}</a
      >
      <small>
        <a dsLink [coreMarketLink]="'listing/details/' + review().listingId">{{
          review().listingName
        }}</a>
        <a dsLink [coreMarketLink]="'listing/sellers/' + review().sellerId">{{
          review().sellerName
        }}</a>
      </small>
      <p>{{ review().text }}</p>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    ds-image {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .title {
      color: inherit;
      font-weight: 600;
    }
    small {
      display: flex;
      flex-wrap: wrap;
      column-gap: calc(var(--space) * 3);
      color: var(--color-text-muted);
    }
    small a {
      color: inherit;
    }
    p {
      display: -webkit-box;
      max-inline-size: 60ch;
      margin: var(--space) 0 0;
      overflow: hidden;
      -webkit-box-orient: vertical;
      -webkit-line-clamp: 2;
    }
  `,
})
export class VisitRatingsPageItem {
  readonly review = input.required<Review>();
}
