import { Component, input, output } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Avatar } from '@marketplace/design-system/avatar';
import { Button } from '@marketplace/design-system/button';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Rating } from '@marketplace/design-system/rating';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerTitlePipe } from '@marketplace/entities/seller/ui';
import { SellerCardOptions } from '../seller-card-options';
import { SellerCardPhone } from '../seller-card-phone/seller-card-phone';

/** Their own picture across the whole width, with the name on top. */
@Component({
  selector: 'listing-seller-card-banner',
  imports: [
    Avatar,
    Button,
    Image,
    Link,
    MarketLink,
    Rating,
    SellerCardPhone,
    SellerTitlePipe,
    TextPipe,
  ],
  template: `<article>
    @if (seller().cover; as cover) {
      <ds-image [src]="cover.src" alt="" />
    }
    <div class="words">
      <ds-avatar
        size="large"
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
        <button type="button" dsButton (click)="asked.emit()">
          {{ 'Write a message' | text }}
        </button>
      }
      @if (options().contact !== 'message' && seller().contactPhone; as phone) {
        <listing-seller-card-phone
          [phone]="phone"
          [options]="options()"
          [takesChats]="seller().contactByChat !== false"
          [title]="about()"
        />
      }
    </div>
  </article>`,
  styles: `
    article {
      overflow: hidden;
      border-radius: var(--radius);
      background: var(--color-surface);
      box-shadow: var(--shadow);
    }
    ds-image {
      display: block;
      block-size: 9rem;
    }
    .words {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: calc(var(--space) * 4);
      padding: calc(var(--space) * 5);
    }
    .words > div {
      flex: 1 1 10rem;
    }
    ds-image + .words ds-avatar {
      margin-block-start: calc(var(--space) * -12);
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
export class SellerCardBanner {
  readonly seller = input.required<Seller>();
  readonly canWrite = input.required<boolean>();
  readonly options = input.required<SellerCardOptions>();
  /** What they sell on this page. */
  readonly about = input<string>();
  readonly asked = output<void>();
}
