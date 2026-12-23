import { Component, input } from '@angular/core';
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

import { PayoutLabel } from '../payout-label/payout-label';
import { PayoutTitlePipe } from '../payout-title-pipe';

/** One payout on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-payout-print-sheet',
  imports: [
    DatePipe,
    MoneyPipe,
    NumberPipe,
    PayoutLabel,
    PayoutTitlePipe,
    TextPipe,
  ],
  templateUrl: './payout-print-sheet.html',
  styleUrl: './payout-print-sheet.scss',
})
export class PayoutPrintSheet {
  readonly payout = input.required<Payout>();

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
