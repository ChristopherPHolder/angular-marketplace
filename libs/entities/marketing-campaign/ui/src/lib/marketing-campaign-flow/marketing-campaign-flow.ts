import { Component, computed, input, linkedSignal } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';

import {
  MARKETING_CAMPAIGN_STATUSES,
  MarketingCampaign,
  nextMarketingCampaignStatuses,
} from '@marketplace/entities/marketing-campaign/model';

/** Every status one marketing campaign can have, where it is now and what may come next. */
@Component({
  selector: 'entity-marketing-campaign-flow',
  imports: [TextPipe],
  templateUrl: './marketing-campaign-flow.html',
  styleUrl: './marketing-campaign-flow.scss',
})
export class MarketingCampaignFlow {
  readonly marketingCampaign = input.required<MarketingCampaign>();

  protected readonly looking = linkedSignal(
    () => this.marketingCampaign().status,
  );
  protected readonly steps = computed(() => {
    const next = nextMarketingCampaignStatuses(this.marketingCampaign());
    return MARKETING_CAMPAIGN_STATUSES.map((status) => ({
      ...status,
      isCurrent: status.value === this.marketingCampaign().status,
      isNext: next.includes(status.value),
    }));
  });
  protected readonly after = computed(() => {
    const next = nextMarketingCampaignStatuses({
      ...this.marketingCampaign(),
      status: this.looking(),
    });
    return MARKETING_CAMPAIGN_STATUSES.filter(({ value }) =>
      next.includes(value),
    );
  });
}
