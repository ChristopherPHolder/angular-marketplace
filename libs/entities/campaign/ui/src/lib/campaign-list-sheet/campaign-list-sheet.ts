import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  Campaign,
} from '@marketplace/entities/campaign/model';

import { CampaignTitlePipe } from '../campaign-title-pipe';

/** All campaigns as one table for paper, with sums below. */
@Component({
  selector: 'entity-campaign-list-sheet',
  imports: [CampaignTitlePipe, DatePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './campaign-list-sheet.html',
  styleUrl: './campaign-list-sheet.scss',
})
export class CampaignListSheet {
  readonly campaigns = input.required<readonly Campaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.campaigns();
    return {
      budget: all.reduce((total, one) => total + (one.budget?.amount ?? 0), 0),
      spent: all.reduce((total, one) => total + (one.spent?.amount ?? 0), 0),
      impressions: all.reduce(
        (total, one) => total + (one.impressions ?? 0),
        0,
      ),
      clicks: all.reduce((total, one) => total + (one.clicks ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.campaigns().find((one) => one.budget)?.budget?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CAMPAIGN_GOAL_OPTIONS = CAMPAIGN_GOAL_OPTIONS;
  protected readonly CAMPAIGN_PLACEMENT_OPTIONS = CAMPAIGN_PLACEMENT_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
