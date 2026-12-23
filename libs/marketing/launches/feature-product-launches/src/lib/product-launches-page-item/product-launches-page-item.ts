import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';
import { MarketingCampaignTitlePipe } from '@marketplace/entities/marketing-campaign/ui';

/** Tells one of the marketing campaigns from the others. */
@Component({
  selector: 'marketing-product-launches-page-item',
  imports: [Image, MarketLink, MarketingCampaignTitlePipe],
  template: `<ds-image [src]="marketingCampaign().picture?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'marketing/launches/launch-room/' + marketingCampaign().id
        "
        >{{ marketingCampaign() | marketingCampaignTitle }}</a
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
export class ProductLaunchesPageItem {
  readonly marketingCampaign = input.required<MarketingCampaign>();
}
