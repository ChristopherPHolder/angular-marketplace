import { Component, computed, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  CAMPAIGN_STATUSES,
  Campaign,
  campaignOption,
  campaignTitle,
} from '@marketplace/entities/campaign/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { CampaignHighlight } from '../campaign-highlight/campaign-highlight';

/** Campaign for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-campaign-card',
  imports: [
    Badge,
    CampaignHighlight,
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    TextPipe,
  ],
  templateUrl: './campaign-card.html',
  styleUrl: './campaign-card.scss',
})
export class CampaignCard {
  readonly campaign = input.required<Campaign>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => campaignTitle(this.campaign()));
  protected readonly status = computed(() =>
    campaignOption(CAMPAIGN_STATUSES, this.campaign().status),
  );
}
