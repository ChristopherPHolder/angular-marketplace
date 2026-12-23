import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  MARKETING_CAMPAIGN_CHANNEL_OPTIONS,
  MarketingCampaign,
} from '@marketplace/entities/marketing-campaign/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { MarketingCampaignTitlePipe } from '../marketing-campaign-title-pipe';

/** Marketing campaigns in the order of starts, month by month. */
@Component({
  selector: 'entity-marketing-campaign-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MarketingCampaignTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-timeline.html',
  styleUrl: './marketing-campaign-timeline.scss',
})
export class MarketingCampaignTimeline {
  readonly marketingCampaigns = input.required<readonly MarketingCampaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.marketingCampaigns()
      .filter((one) => one.startsAt)
      .sort((a, b) => (a.startsAt ?? '').localeCompare(b.startsAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, MarketingCampaign[]>();
    for (const one of dated) {
      const month = (one.startsAt ?? '').slice(0, 7);
      months.set(month, [...(months.get(month) ?? []), one]);
    }
    return [...months].map(([key, all]) => ({ key: `${key}-01`, all }));
  });
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MARKETING_CAMPAIGN_CHANNEL_OPTIONS =
    MARKETING_CAMPAIGN_CHANNEL_OPTIONS;
}
