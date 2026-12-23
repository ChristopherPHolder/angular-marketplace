import { Component, input } from '@angular/core';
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

import { SubscriptionLabel } from '../subscription-label/subscription-label';
import { SubscriptionTitlePipe } from '../subscription-title-pipe';

/** One subscription on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-subscription-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    SubscriptionLabel,
    SubscriptionTitlePipe,
    TextPipe,
  ],
  templateUrl: './subscription-print-sheet.html',
  styleUrl: './subscription-print-sheet.scss',
})
export class SubscriptionPrintSheet {
  readonly subscription = input.required<Subscription>();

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
