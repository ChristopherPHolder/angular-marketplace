import { Component, computed, input } from '@angular/core';
import { MoneyPipe } from '@marketplace/core/localization/ui';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Campaign, campaignTitle } from '@marketplace/entities/campaign/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** A small square for a shelf or a dashboard: the picture with its name on it. */
@Component({
  selector: 'entity-campaign-tile',
  imports: [CardLink, Image, MarketLink, MoneyPipe],
  templateUrl: './campaign-tile.html',
  styleUrl: './campaign-tile.scss',
})
export class CampaignTile {
  readonly campaign = input.required<Campaign>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => campaignTitle(this.campaign()));
}
