import { Component, computed, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SUBSCRIPTION_PERIOD_OPTIONS,
  SUBSCRIPTION_STATUSES,
  Subscription,
} from '@marketplace/entities/subscription/model';

/** How many subscriptions there are of each kind and what they add up to. */
@Component({
  selector: 'entity-subscription-breakdown',
  imports: [MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './subscription-breakdown.html',
  styleUrl: './subscription-breakdown.scss',
})
export class SubscriptionBreakdown {
  readonly subscriptions = input.required<readonly Subscription[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly by = signal<'status' | 'period'>('status');
  protected readonly rows = computed(() => {
    const by = this.by();
    const options: readonly { value: string; label: string }[] =
      by === 'status' ? SUBSCRIPTION_STATUSES : SUBSCRIPTION_PERIOD_OPTIONS;
    const all = this.subscriptions();
    return options.map(({ value, label }) => {
      const found = all.filter((one) => one[by] === value);
      return {
        value,
        label,
        count: found.length,
        share: all.length ? found.length / all.length : 0,
        sum: found.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    });
  });
  protected readonly currency = computed(
    () =>
      this.subscriptions().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
}
