import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  SUBSCRIPTION_PERIOD_OPTIONS,
  SUBSCRIPTION_STATUSES,
  Subscription,
} from '@marketplace/entities/subscription/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { SubscriptionTitlePipe } from '../subscription-title-pipe';

/** Subscriptions in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-subscription-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    SubscriptionTitlePipe,
    TextPipe,
  ],
  templateUrl: './subscription-board.html',
  styleUrl: './subscription-board.scss',
})
export class SubscriptionBoard {
  readonly subscriptions = input.required<readonly Subscription[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    SUBSCRIPTION_STATUSES.map((status) => {
      const all = this.subscriptions().filter(
        (one) => one.status === status.value,
      );
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      };
    }),
  );
  protected readonly currency = computed(
    () =>
      this.subscriptions().find((one) => one.price)?.price?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SUBSCRIPTION_PERIOD_OPTIONS = SUBSCRIPTION_PERIOD_OPTIONS;
}
