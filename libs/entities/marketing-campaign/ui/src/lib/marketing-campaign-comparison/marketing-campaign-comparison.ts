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

/** Up to four marketing campaigns next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-marketing-campaign-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MarketingCampaignTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './marketing-campaign-comparison.html',
  styleUrl: './marketing-campaign-comparison.scss',
})
export class MarketingCampaignComparison {
  readonly marketingCampaigns = input.required<readonly MarketingCampaign[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.marketingCampaigns()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.marketingCampaigns().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    budget: [...this.compared()].sort(
      (a, b) => (b.budget?.amount ?? 0) - (a.budget?.amount ?? 0),
    )[0]?.id,
    spent: [...this.compared()].sort(
      (a, b) => (b.spent?.amount ?? 0) - (a.spent?.amount ?? 0),
    )[0]?.id,
    sent: [...this.compared()].sort((a, b) => (b.sent ?? 0) - (a.sent ?? 0))[0]
      ?.id,
    opened: [...this.compared()].sort(
      (a, b) => (b.opened ?? 0) - (a.opened ?? 0),
    )[0]?.id,
    clicked: [...this.compared()].sort(
      (a, b) => (b.clicked ?? 0) - (a.clicked ?? 0),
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

  protected differs(field: keyof MarketingCampaign): boolean {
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
  protected readonly MARKETING_CAMPAIGN_CHANNEL_OPTIONS =
    MARKETING_CAMPAIGN_CHANNEL_OPTIONS;
}
