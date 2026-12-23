import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MARKETING_CAMPAIGN_STATUSES,
  MarketingCampaign,
} from '@marketplace/entities/marketing-campaign/model';

/** How many marketing campaigns there are of each kind and what they add up to. */
@Component({
  selector: 'entity-marketing-campaign-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './marketing-campaign-breakdown.html',
  styleUrl: './marketing-campaign-breakdown.scss',
})
export class MarketingCampaignBreakdown {
  readonly marketingCampaigns = input.required<readonly MarketingCampaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'channel'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? MARKETING_CAMPAIGN_STATUSES
        : MARKETING_CAMPAIGN_CHANNEL_OPTIONS;
    const all = this.marketingCampaigns();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.budget?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.marketingCampaigns().find((one) => one.budget)?.budget?.currency ??
      'EUR',
  );
}
