import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { Campaign } from '@marketplace/entities/campaign/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

import { CampaignHighlight } from '../campaign-highlight/campaign-highlight';
import { CampaignLabel } from '../campaign-label/campaign-label';
import { CampaignTitlePipe } from '../campaign-title-pipe';

/** Campaign for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-campaign-card',
  imports: [
    CampaignHighlight,
    CampaignLabel,
    CampaignTitlePipe,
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
}
