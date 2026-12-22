import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Image } from '@marketplace/design-system/image';
import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_STATUSES,
  Campaign,
  campaignOption,
  campaignTitle,
} from '@marketplace/entities/campaign/model';

import { CampaignHighlight } from '../campaign-highlight/campaign-highlight';

/** The top of a page about one campaign. The slot `actions` is for buttons. */
@Component({
  selector: 'entity-campaign-header',
  imports: [Badge, CampaignHighlight, DatePipe, Image, NumberPipe, TextPipe],
  templateUrl: './campaign-header.html',
  styleUrl: './campaign-header.scss',
})
export class CampaignHeader {
  readonly campaign = input.required<Campaign>();

  protected readonly title = computed(() => campaignTitle(this.campaign()));
  protected readonly status = computed(() =>
    campaignOption(CAMPAIGN_STATUSES, this.campaign().status),
  );
  protected readonly goalOption = computed(() =>
    campaignOption(CAMPAIGN_GOAL_OPTIONS, this.campaign().goal),
  );
}
