import { Component, input } from '@angular/core';
import { MarketLink } from '@marketplace/core/navigation/ui';
import { Image } from '@marketplace/design-system/image';
import { Link } from '@marketplace/design-system/link';
import { Campaign } from '@marketplace/entities/campaign/model';
import { CampaignTitlePipe } from '@marketplace/entities/campaign/ui';

/** Tells one of the campaigns from the others. */
@Component({
  selector: 'personalization-onsite-journeys-page-item',
  imports: [CampaignTitlePipe, Image, Link, MarketLink],
  template: `<ds-image [src]="campaign().picture?.src" alt="" />
    <div>
      <a
        class="title"
        [coreMarketLink]="
          'personalization/journeys-onsite/onsite-journey/' + campaign().id
        "
        >{{ campaign() | campaignTitle }}</a
      >
      <small>
        <a
          dsLink
          [coreMarketLink]="'listing/sellers/' + campaign().advertiserId"
          >{{ campaign().advertiserName }}</a
        >
        @if (campaign().promotionId) {
          <span>{{ campaign().promotionName }}</span>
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
export class OnsiteJourneysPageItem {
  readonly campaign = input.required<Campaign>();
}
