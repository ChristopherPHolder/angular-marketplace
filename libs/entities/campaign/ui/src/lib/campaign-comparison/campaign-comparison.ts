import { Component, computed, input, signal } from '@angular/core';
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
import { MarketLink } from '@marketplace/core/navigation/ui';

import { CampaignTitlePipe } from '../campaign-title-pipe';

/** Up to four campaigns next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-campaign-comparison',
  imports: [
    CampaignTitlePipe,
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './campaign-comparison.html',
  styleUrl: './campaign-comparison.scss',
})
export class CampaignComparison {
  readonly campaigns = input.required<readonly Campaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.campaigns()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.campaigns().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    budget: [...this.compared()].sort(
      (a, b) => (b.budget?.amount ?? 0) - (a.budget?.amount ?? 0),
    )[0]?.id,
    spent: [...this.compared()].sort(
      (a, b) => (b.spent?.amount ?? 0) - (a.spent?.amount ?? 0),
    )[0]?.id,
    impressions: [...this.compared()].sort(
      (a, b) => (b.impressions ?? 0) - (a.impressions ?? 0),
    )[0]?.id,
    clicks: [...this.compared()].sort(
      (a, b) => (b.clicks ?? 0) - (a.clicks ?? 0),
    )[0]?.id,
    sales: [...this.compared()].sort(
      (a, b) => (b.sales ?? 0) - (a.sales ?? 0),
    )[0]?.id,
  }));

  protected pick(id: string): void {
    const picked = this.picked();
    this.choice.set(
      picked.includes(id)
        ? picked.filter((one) => one !== id)
        : [...picked, id],
    );
  }

  protected differs(field: keyof Campaign): boolean {
    return (
      new Set(this.compared().map((one) => JSON.stringify(one[field]))).size > 1
    );
  }
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly CAMPAIGN_GOAL_OPTIONS = CAMPAIGN_GOAL_OPTIONS;
  protected readonly CAMPAIGN_PLACEMENT_OPTIONS = CAMPAIGN_PLACEMENT_OPTIONS;
}
