import { Component, input, signal } from '@angular/core';
import {
  DatePipe,
  MoneyPipe,
  NumberPipe,
  TextPipe,
} from '@marketplace/core/localization/ui';

import {
  LEDGER_ENTRY_SIDE_OPTIONS,
  LedgerEntry,
} from '@marketplace/entities/ledger-entry/model';

import { LedgerEntryTitlePipe } from '../ledger-entry-title-pipe';

/** Everything about one entry beside a list, in groups that fold. */
@Component({
  selector: 'entity-ledger-entry-detail-panel',
  imports: [DatePipe, LedgerEntryTitlePipe, MoneyPipe, NumberPipe, TextPipe],
  templateUrl: './ledger-entry-detail-panel.html',
  styleUrl: './ledger-entry-detail-panel.scss',
})
export class LedgerEntryDetailPanel {
  readonly ledgerEntry = input.required<LedgerEntry>();

  protected readonly copied = signal(false);
  protected words(
    options: readonly { value: string; label: string }[],
    value: string | undefined,
  ): string {
    return options.find((one) => one.value === value)?.label ?? '';
  }
  protected readonly LEDGER_ENTRY_SIDE_OPTIONS = LEDGER_ENTRY_SIDE_OPTIONS;

  protected async copy(): Promise<void> {
    await globalThis.navigator?.clipboard?.writeText(this.ledgerEntry().id);
    this.copied.set(true);
  }
}
