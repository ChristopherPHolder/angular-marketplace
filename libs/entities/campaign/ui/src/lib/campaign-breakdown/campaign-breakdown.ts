import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  CAMPAIGN_GOAL_OPTIONS,
  CAMPAIGN_PLACEMENT_OPTIONS,
  CAMPAIGN_STATUSES,
  Campaign,
} from '@marketplace/entities/campaign/model';

/** How many campaigns there are of each kind and what they add up to. */
@Component({
  selector: 'entity-campaign-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './campaign-breakdown.html',
  styleUrl: './campaign-breakdown.scss',
})
export class CampaignBreakdown {
  readonly campaigns = input.required<readonly Campaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'goal' | 'placement'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status'
        ? CAMPAIGN_STATUSES
        : by === 'goal'
          ? CAMPAIGN_GOAL_OPTIONS
          : CAMPAIGN_PLACEMENT_OPTIONS;
    const all = this.campaigns();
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
    () => this.campaigns().find((one) => one.budget)?.budget?.currency ?? 'EUR',
  );
}
