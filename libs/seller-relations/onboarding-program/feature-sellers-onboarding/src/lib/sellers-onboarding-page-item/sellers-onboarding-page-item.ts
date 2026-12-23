import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Seller } from '@marketplace/entities/seller/model';
import { SellerTitlePipe } from '@marketplace/entities/seller/ui';

/** Tells one of the sellers from the others, and what it says. */
@Component({
  selector: 'seller-relations-sellers-onboarding-page-item',
  imports: [Image, MarketLink, SellerTitlePipe],
  template: `<ds-image [src]="seller().logo?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'seller-relations/onboarding-program/onboarding-file/' + seller().id
        "
        >{{ seller() | sellerTitle }}</a
      >
      <small>
        <span>{{ seller().userName }}</span>
        @if (seller().addressId) {
          <span>{{ seller().addressName }}</span>
        }
      </small>
      @if (seller().about; as about) {
        <p>{{ about }}</p>
      }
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
export class SellersOnboardingPageItem {
  readonly seller = input.required<Seller>();
}
