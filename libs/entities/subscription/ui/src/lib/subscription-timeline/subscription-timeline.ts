import { Component, computed, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SUBSCRIPTION_PERIOD_OPTIONS,
  Subscription,
} from '@marketplace/entities/subscription/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SubscriptionTitlePipe } from '../subscription-title-pipe';

/** Subscriptions in the order of next payment, month by month. */
@Component({
  selector: 'entity-subscription-timeline',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SubscriptionTitlePipe,
    TextPipe,
  ],
  templateUrl: './subscription-timeline.html',
  styleUrl: './subscription-timeline.scss',
})
export class SubscriptionTimeline {
  readonly subscriptions = input.required<readonly Subscription[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly oldestFirst = signal(false);
  protected readonly months = computed(() => {
    const dated = this.subscriptions()
      .filter((one) => one.nextAt)
      .sort((a, b) => (a.nextAt ?? '').localeCompare(b.nextAt ?? ''));
    if (!this.oldestFirst()) dated.reverse();
    const months = new Map<string, Subscription[]>();
    for (const one of dated) {
      const month = (one.nextAt ?? '').slice(0, 7);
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
  protected readonly SUBSCRIPTION_PERIOD_OPTIONS = SUBSCRIPTION_PERIOD_OPTIONS;
}
