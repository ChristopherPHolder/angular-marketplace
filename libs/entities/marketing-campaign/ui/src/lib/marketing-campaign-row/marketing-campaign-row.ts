import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MarketingCampaign,
  marketingCampaignOption,
} from '@marketplace/entities/marketing-campaign/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketingCampaignLabel } from '../marketing-campaign-label/marketing-campaign-label';
import { MarketingCampaignTitlePipe } from '../marketing-campaign-title-pipe';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-marketing-campaign-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    MarketingCampaignLabel,
    MarketingCampaignTitlePipe,
    MoneyPipe,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-row.html',
  styleUrl: './marketing-campaign-row.scss',
})
export class MarketingCampaignRow {
  readonly marketingCampaign = input.required<MarketingCampaign>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly channelOption = computed(() =>
    marketingCampaignOption(
      MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
      this.marketingCampaign().channel,
    ),
  );
}
