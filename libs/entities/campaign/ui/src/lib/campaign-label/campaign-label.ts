import { Component, computed, input } from '@angular/core';

import { Icon } from '@marketplace/design-system/icon';
import { Campaign, campaignTitle } from '@marketplace/entities/campaign/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** Its name in a line of text, with a small icon. */
@Component({
  selector: 'entity-campaign-label',
  imports: [Icon, MarketLink],
  templateUrl: './campaign-label.html',
  styleUrl: './campaign-label.scss',
})
export class CampaignLabel {
  readonly campaign = input.required<Campaign>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => campaignTitle(this.campaign()));
}
