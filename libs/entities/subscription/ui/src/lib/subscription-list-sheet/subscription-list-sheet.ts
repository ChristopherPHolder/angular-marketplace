import { Component, computed, input } from '@angular/core';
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

import { SubscriptionTitlePipe } from '../subscription-title-pipe';

/** All subscriptions as one table for paper, with sums below. */
@Component({
  selector: 'entity-subscription-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, SubscriptionTitlePipe, TextPipe],
  templateUrl: './subscription-list-sheet.html',
  styleUrl: './subscription-list-sheet.scss',
})
export class SubscriptionListSheet {
  readonly subscriptions = input.required<readonly Subscription[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.subscriptions();
    return {
      price: all.reduce((total, one) => total + (one.price?.amount ?? 0), 0),
      quantity: all.reduce((total, one) => total + (one.quantity ?? 0), 0),
      payments: all.reduce((total, one) => total + (one.payments ?? 0), 0),
    };
  });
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

  protected print(): void {
    globalThis.print?.();
  }
}
