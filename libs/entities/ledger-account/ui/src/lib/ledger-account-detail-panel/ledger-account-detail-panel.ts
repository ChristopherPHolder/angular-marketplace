import { Component, input, signal } from '@angular/core';
import {
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LEDGER_ACCOUNT_KIND_OPTIONS,
  LedgerAccount,
} from '@marketplace/entities/ledger-account/model';

import { LedgerAccountTitlePipe } from '../ledger-account-title-pipe';

/** Everything about one account in the books beside a list, in groups that fold. */
@Component({
  selector: 'entity-ledger-account-detail-panel',
  imports: [LedgerAccountTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './ledger-account-detail-panel.html',
  styleUrl: './ledger-account-detail-panel.scss',
})
export class LedgerAccountDetailPanel {
  readonly ledgerAccount = input.required<LedgerAccount>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LEDGER_ACCOUNT_KIND_OPTIONS = LEDGER_ACCOUNT_KIND_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.ledgerAccount().id);
    this.copied.set(true);
  }
}
