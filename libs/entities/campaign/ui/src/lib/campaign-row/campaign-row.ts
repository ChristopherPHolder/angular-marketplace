import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { CardLink } from '@marketplace/design-system/card';
import { Image } from '@marketplace/design-system/image';
import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_STATUSES,
  Campaign,
  campaignOption,
  campaignTitle,
} from '@marketplace/entities/campaign/model';

import { MarketLink } from '@marketplace/core/navigation/ui';

/** One line in a list. Facts leave from the right when there is less room. */
@Component({
  selector: 'entity-campaign-row',
  imports: [
    Badge,
    CardLink,
    DatePipe,
    Image,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './campaign-row.html',
  styleUrl: './campaign-row.scss',
})
export class CampaignRow {
  readonly campaign = input.required<Campaign>();
  /** The page about it, within the market: `listing/details/listing-details/demo:12`. */
  readonly link = input<string>();

  protected readonly title = computed(() => campaignTitle(this.campaign()));
  protected readonly status = computed(() =>
    campaignOption(CAMPAIGN_STATUSES, this.campaign().status),
  );
  protected readonly goalOption = computed(() =>
    campaignOption(CAMPAIGN_GOAL_OPTIONS, this.campaign().goal),
  );
}
