import { Component, computed, input } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  PAYOUT_SPEED_OPTIONS,
  PAYOUT_STATUSES,
  Payout,
} from '@marketplace/entities/payout/model';
import { MarketLink } from '@marketplace/core/navigation/ui';

import { PayoutTitlePipe } from '../payout-title-pipe';

/** Payouts in one column for each status, with what each column adds up to. */
@Component({
  selector: 'entity-payout-board',
  imports: [
    DatePipe,
    MarketLink,
    MoneyPipe,
    NumberPipe,
    PayoutTitlePipe,
    TextPipe,
  ],
  templateUrl: './payout-board.html',
  styleUrl: './payout-board.scss',
})
export class PayoutBoard {
  readonly payouts = input.required<readonly Payout[]>();
  /** Where one of them is, without the id. */
  readonly link = input<string>();

  protected readonly columns = computed(() =>
    PAYOUT_STATUSES.map((status) => {
      const all = this.payouts().filter((one) => one.status === status.value);
      return {
        status,
        all,
        sum: all.reduce((total, one) => total + (one.gross?.amount ?? 0), 0),
      };
    }),
  );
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
}
