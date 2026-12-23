import { Component, input } from '@angular/core';
import { DatePipe, TextPipe } from '@marketplace/core/localization/ui';
import { Card, CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketingCampaignHighlight } from '../marketing-campaign-highlight/marketing-campaign-highlight';
import { MarketingCampaignLabel } from '../marketing-campaign-label/marketing-campaign-label';
import { MarketingCampaignTitlePipe } from '../marketing-campaign-title-pipe';

/** Marketing campaign for a grid or a page. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-marketing-campaign-card',
  imports: [
    Card,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    MarketingCampaignHighlight,
    MarketingCampaignLabel,
    MarketingCampaignTitlePipe,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-card.html',
  styleUrl: './marketing-campaign-card.scss',
})
export class MarketingCampaignCard {
  readonly marketingCampaign = input.required<MarketingCampaign>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();
}
