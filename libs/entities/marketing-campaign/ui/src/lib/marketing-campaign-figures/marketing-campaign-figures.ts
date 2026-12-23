import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { MarketingCampaign } from '@marketplace/entities/marketing-campaign/model';

/** The numbers of all marketing campaigns together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-marketing-campaign-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './marketing-campaign-figures.html',
  styleUrl: './marketing-campaign-figures.scss',
})
export class MarketingCampaignFigures {
  readonly marketingCampaigns = input.required<readonly MarketingCampaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly budget = computed(() =>
    this.figure(
      this.marketingCampaigns().map((one) => one.budget?.amount),
      this.marketingCampaigns().find((one) => one.budget)?.budget?.currency,
    ),
  );
  protected readonly spent = computed(() =>
    this.figure(
      this.marketingCampaigns().map((one) => one.spent?.amount),
      this.marketingCampaigns().find((one) => one.spent)?.spent?.currency,
    ),
  );
  protected readonly sent = computed(() =>
    this.figure(
      this.marketingCampaigns().map((one) => one.sent),
      undefined,
    ),
  );
  protected readonly opened = computed(() =>
    this.figure(
      this.marketingCampaigns().map((one) => one.opened),
      undefined,
    ),
  );
  protected readonly clicked = computed(() =>
    this.figure(
      this.marketingCampaigns().map((one) => one.clicked),
      undefined,
    ),
  );

  private figure(
    values: readonly (number | undefined)[],
    currency: string | undefined,
  ) {
    const known = values
      .filter((value) => value !== undefined)
      .sort((a, b) => a - b);
    if (!known.length) return undefined;
    return {
      lowest: known[0],
      highest: known[known.length - 1],
      middle: known[Math.floor(known.length / 2)],
      sum: known.reduce((total, value) => total + value, 0),
      currency: currency ?? 'EUR',
    };
  }
}
