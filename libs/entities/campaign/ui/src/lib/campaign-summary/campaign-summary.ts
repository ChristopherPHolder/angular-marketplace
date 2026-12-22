import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import { Image } from '@marketplace/design-system/image';
import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  CAMPAIGN_STATUSES,
  Campaign,
  campaignOption,
} from '@marketplace/entities/campaign/model';

/** Everything known about it, for a details page or a print. Leaves out what isn't filled in. */
@Component({
  selector: 'entity-campaign-summary',
  imports: [Badge, DatePipe, Image, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './campaign-summary.html',
  styleUrl: './campaign-summary.scss',
})
export class CampaignSummary {
  readonly campaign = input.required<Campaign>();

  protected readonly status = computed(() =>
    campaignOption(CAMPAIGN_STATUSES, this.campaign().status),
  );
  protected readonly goalOption = computed(() =>
    campaignOption(CAMPAIGN_GOAL_OPTIONS, this.campaign().goal),
  );
  protected readonly placementOption = computed(() =>
    campaignOption(CAMPAIGN_PLACEMENT_OPTIONS, this.campaign().placement),
  );
}
