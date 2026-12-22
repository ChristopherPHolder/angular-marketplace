import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  CAMPAIGN_STATUSES,
  Campaign,
  campaignOption,
} from '@marketplace/entities/campaign/model';

/** Where it stands, in a word and a color: draft, in review, running, paused, rejected, ended. */
@Component({
  selector: 'entity-campaign-label',
  imports: [Badge, TextPipe],
  templateUrl: './campaign-label.html',
  styleUrl: './campaign-label.scss',
})
export class CampaignLabel {
  readonly campaign = input.required<Campaign>();

  protected readonly status = computed(() =>
    campaignOption(CAMPAIGN_STATUSES, this.campaign().status),
  );
}
