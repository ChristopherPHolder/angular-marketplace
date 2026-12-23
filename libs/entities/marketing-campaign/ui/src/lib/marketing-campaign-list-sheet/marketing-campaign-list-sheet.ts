import { Component, computed, input } from '@angular/core';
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

import { MarketingCampaignTitlePipe } from '../marketing-campaign-title-pipe';

/** All marketing campaigns as one table for paper, with sums below. */
@Component({
  selector: 'entity-marketing-campaign-list-sheet',
  imports: [
    DatePipe,
    MarketingCampaignTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-list-sheet.html',
  styleUrl: './marketing-campaign-list-sheet.scss',
})
export class MarketingCampaignListSheet {
  readonly marketingCampaigns = input.required<readonly MarketingCampaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.marketingCampaigns();
    return {
      budget: all.reduce((total, one) => total + (one.budget?.amount ?? 0), 0),
      spent: all.reduce((total, one) => total + (one.spent?.amount ?? 0), 0),
      sent: all.reduce((total, one) => total + (one.sent ?? 0), 0),
      opened: all.reduce((total, one) => total + (one.opened ?? 0), 0),
      clicked: all.reduce((total, one) => total + (one.clicked ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () =>
      this.marketingCampaigns().find((one) => one.budget)?.budget?.currency ??
      'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly MARKETING_CAMPAIGN_CHANNEL_OPTIONS =
    MARKETING_CAMPAIGN_CHANNEL_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
