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

/** Up to four subscriptions next to each other, with what differs and what is highest. */
@Component({
  selector: 'entity-subscription-comparison',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SubscriptionTitlePipe,
    TextPipe,
  ],
  templateUrl: './subscription-comparison.html',
  styleUrl: './subscription-comparison.scss',
})
export class SubscriptionComparison {
  readonly subscriptions = input.required<readonly Subscription[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  private readonly choice = signal<readonly string[] | undefined>(undefined);
  protected readonly picked = computed(
    () =>
      this.choice() ??
      this.subscriptions()
        .slice(0, 2)
        .map(({ id }) => id),
  );
  protected readonly compared = computed(() =>
    this.subscriptions().filter(({ id }) => this.picked().includes(id)),
  );
  protected readonly onlyDifferent = signal(false);
  protected readonly highest = computed(() => ({
    price: [...this.compared()].sort(
      (a, b) => (b.price?.amount ?? 0) - (a.price?.amount ?? 0),
    )[0]?.id,
    quantity: [...this.compared()].sort(
      (a, b) => (b.quantity ?? 0) - (a.quantity ?? 0),
    )[0]?.id,
    payments: [...this.compared()].sort(
      (a, b) => (b.payments ?? 0) - (a.payments ?? 0),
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

  protected differs(field: keyof Subscription): boolean {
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
  protected readonly SUBSCRIPTION_PERIOD_OPTIONS = SUBSCRIPTION_PERIOD_OPTIONS;
}
