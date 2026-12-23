import { Component, input, signal } from '@angular/core';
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

/** Everything about one subscription beside a list, in groups that fold. */
@Component({
  selector: 'entity-subscription-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, SubscriptionTitlePipe, TextPipe],
  templateUrl: './subscription-detail-panel.html',
  styleUrl: './subscription-detail-panel.scss',
})
export class SubscriptionDetailPanel {
  readonly subscription = input.required<Subscription>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly SUBSCRIPTION_PERIOD_OPTIONS = SUBSCRIPTION_PERIOD_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.subscription().id);
    this.copied.set(true);
  }
}
