import { Component, computed, input } from '@angular/core';
import { TextPipe } from '@marketplace/core/localization/ui';
import { Badge } from '@marketplace/design-system/badge';
import {
  LEDGER_ENTRY_STATUSES,
  LedgerEntry,
  ledgerEntryOption,
} from '@marketplace/entities/ledger-entry/model';

/** Where it stands, in a word and a color: draft, posted, cancelled. */
@Component({
  selector: 'entity-ledger-entry-label',
  imports: [Badge, TextPipe],
  templateUrl: './ledger-entry-label.html',
  styleUrl: './ledger-entry-label.scss',
})
export class LedgerEntryLabel {
  readonly ledgerEntry = input.required<LedgerEntry>();

  protected readonly status = computed(() =>
    ledgerEntryOption(LEDGER_ENTRY_STATUSES, this.ledgerEntry().status),
  );
}
