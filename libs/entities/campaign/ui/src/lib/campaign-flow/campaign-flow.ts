import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  CAMPAIGN_STATUSES,
  Campaign,
  nextCampaignStatuses,
} from '@marketplace/entities/campaign/model';

/** Every status one campaign can have, where it is now and what may come next. */
@Component({
  selector: 'entity-campaign-flow',
  imports: [TextPipe],
  templateUrl: './campaign-flow.html',
  styleUrl: './campaign-flow.scss',
})
export class CampaignFlow {
  readonly campaign = input.required<Campaign>();

  protected readonly looking = linkedSignal(() => this.campaign().status);
  protected readonly steps = computed(() => {
    const next = nextCampaignStatuses(this.campaign());
    return CAMPAIGN_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.campaign().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextCampaignStatuses({
      ...this.campaign(),
      status: this.looking(),
    });
    return CAMPAIGN_STATUSES.filter(({ value }) => next.includes(value));
  });
}
