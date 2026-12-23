import { Component, computed, input } from '@angular/core';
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

/** All payouts as one table for paper, with sums below. */
@Component({
  selector: 'entity-payout-list-sheet',
  imports: [DatePipe, MoneyPipe, NumberPipe, PayoutTitlePipe, TextPipe],
  templateUrl: './payout-list-sheet.html',
  styleUrl: './payout-list-sheet.scss',
})
export class PayoutListSheet {
  readonly payouts = input.required<readonly Payout[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly sums = computed(() => {
    const all = this.payouts();
    return {
      gross: all.reduce((total, one) => total + (one.gross?.amount ?? 0), 0),
      fees: all.reduce((total, one) => total + (one.fees?.amount ?? 0), 0),
      amount: all.reduce((total, one) => total + (one.amount?.amount ?? 0), 0),
      orders: all.reduce((total, one) => total + (one.orders ?? 0), 0),
    };
  });
  protected readonly currency = computed(
    () => this.payouts().find((one) => one.gross)?.gross?.currency ?? 'EUR',
  );
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly PAYOUT_SPEED_OPTIONS = PAYOUT_SPEED_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
