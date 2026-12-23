import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Partner } from '@marketplace/entities/partner/model';
import { PartnerTitlePipe } from '@marketplace/entities/partner/ui';

/** Tells one of the partners from the others. */
@Component({
  selector: 'seller-relations-service-providers-for-sellers-page-item',
  imports: [Image, MarketLink, PartnerTitlePipe],
  template: `<ds-image [src]="partner().logo?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'seller-relations/managed-services/seller-service-provider/' +
          partner().id
        "
        >{{ partner() | partnerTitle }}</a
      >
      <small>
        <span>{{ partner().userName }}</span>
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
  `,
})
export class ServiceProvidersForSellersPageItem {
  readonly partner = input.required<Partner>();
}
