import { Component, input } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LedgerAccount,
} from '@marketplace/entities/ledger-account/model';

import { LedgerAccountLabel } from '../ledger-account-label/ledger-account-label';
import { LedgerAccountTitlePipe } from '../ledger-account-title-pipe';

/** One account in the books on a sheet of paper, with room to sign. */
@Component({
  selector: 'entity-ledger-account-print-sheet',
  imports: [
    LedgerAccountLabel,
    LedgerAccountTitlePipe,
    MoneyPipe,
    NumberPipe,
    TextPipe,
  ],
  templateUrl: './ledger-account-print-sheet.html',
  styleUrl: './ledger-account-print-sheet.scss',
})
export class LedgerAccountPrintSheet {
  readonly ledgerAccount = input.required<LedgerAccount>();

  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LEDGER_ACCOUNT_KIND_OPTIONS = LEDGER_ACCOUNT_KIND_OPTIONS;

  protected print(): void {
    globalThis.print?.();
  }
}
