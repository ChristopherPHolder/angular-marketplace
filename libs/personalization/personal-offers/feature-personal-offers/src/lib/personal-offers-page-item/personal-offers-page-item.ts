import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Icon } from '@marketplace/design-system/icon';
import { Link } from '@marketplace/design-system/link';
import { Promotion } from '@marketplace/entities/promotion/model';
import { PromotionTitlePipe } from '@marketplace/entities/promotion/ui';

/** Tells one of the promotions from the others. */
@Component({
  selector: 'personalization-personal-offers-page-item',
  imports: [Icon, Link, MarketLink, PromotionTitlePipe],
  template: `<span class="mark"><ds-icon name="gift" [size]="20" /></span>
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'personalization/personal-offers/personal-offer/' + promotion().id
        "
        >{{ promotion() | promotionTitle }}</a
      >
      <small>
        @if (promotion().sellerId) {
          <a
            dsLink
            [coreMarketLink]="'listing/sellers/' + promotion().sellerId"
            >{{ promotion().sellerName }}</a
          >
        }
      </small>
    </div>`,
  styles: `
    :host {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: start;
      gap: calc(var(--space) * 3);
      text-align: start;
    }
    .mark {
      inline-size: 3rem;
      aspect-ratio: 1;
      border-radius: var(--radius);
      overflow: hidden;
    }
    .mark {
      display: grid;
      place-content: center;
      background: color-mix(in srgb, var(--color-primary) 12%, transparent);
      color: var(--color-primary);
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
  `,
})
export class PersonalOffersPageItem {
  readonly promotion = input.required<Promotion>();
}
