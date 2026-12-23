import { Component, computed, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import { Campaign } from '@marketplace/entities/campaign/model';

/** The numbers of all campaigns together: lowest, middle, highest and sum. */
@Component({
  selector: 'entity-campaign-figures',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './campaign-figures.html',
  styleUrl: './campaign-figures.scss',
})
export class CampaignFigures {
  readonly campaigns = input.required<readonly Campaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly budget = computed(() =>
    this.figure(
      this.campaigns().map((one) => one.budget?.amount),
      this.campaigns().find((one) => one.budget)?.budget?.currency,
    ),
  );
  protected readonly spent = computed(() =>
    this.figure(
      this.campaigns().map((one) => one.spent?.amount),
      this.campaigns().find((one) => one.spent)?.spent?.currency,
    ),
  );
  protected readonly impressions = computed(() =>
    this.figure(
      this.campaigns().map((one) => one.impressions),
      undefined,
    ),
  );
  protected readonly clicks = computed(() =>
    this.figure(
      this.campaigns().map((one) => one.clicks),
      undefined,
    ),
  );
  protected readonly sales = computed(() =>
    this.figure(
      this.campaigns().map((one) => one.sales),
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
