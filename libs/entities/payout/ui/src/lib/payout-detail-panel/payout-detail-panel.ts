import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PAYOUT_SPEED_OPTIONS,
  Payout,
} from '@marketplace/entities/payout/model';

import { PayoutTitlePipe } from '../payout-title-pipe';

/** Everything about one payout beside a list, in groups that fold. */
@Component({
  selector: 'entity-payout-detail-panel',
  imports: [DatePipe, MoneyPipe, NumberPipe, PayoutTitlePipe, TextPipe],
  templateUrl: './payout-detail-panel.html',
  styleUrl: './payout-detail-panel.scss',
})
export class PayoutDetailPanel {
  readonly payout = input.required<Payout>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PAYOUT_SPEED_OPTIONS = PAYOUT_SPEED_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.payout().id);
    this.copied.set(true);
  }
}
