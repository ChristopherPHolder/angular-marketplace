import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Partner } from '@marketplace/entities/partner/model';
import { PartnerTitlePipe } from '@marketplace/entities/partner/ui';

/** Tells one of the partners from the others. */
@Component({
  selector: 'marketing-partners-page-item',
  imports: [Image, MarketLink, PartnerTitlePipe],
  template: `<ds-image [src]="partner().logo?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="'marketing/partners/partner/' + partner().id"
        >{{ partner() | partnerTitle }}</a
      >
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
  `,
})
export class PartnersPageItem {
  readonly partner = input.required<Partner>();
}
